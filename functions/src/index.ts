import { setGlobalOptions } from 'firebase-functions/v2';
import { onDocumentCreated, onDocumentWritten } from 'firebase-functions/v2/firestore';
import { onCall, HttpsError, type CallableRequest } from 'firebase-functions/v2/https';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { defineSecret, defineString } from 'firebase-functions/params';
import * as logger from 'firebase-functions/logger';
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import nodemailer, { type Transporter } from 'nodemailer';
import { EventEmitter } from 'node:events';

initializeApp();
// Downloading a resume, the Storage library puts 11 listeners on one internal stream (a fixed
// number per download, not a leak), one over Node's default of 10, which logged a
// MaxListenersExceededWarning on every application
EventEmitter.defaultMaxListeners = 20;
setGlobalOptions({ region: 'asia-south1', maxInstances: 5 });

// Values come from functions/.env (non-secret) and Secret Manager (firebase functions:secrets:set SMTP_PASSWORD).
// Email goes out over SMTP: Gmail by default (an App password), or any other provider by changing SMTP_HOST/PORT.
const SMTP_PASSWORD = defineSecret('SMTP_PASSWORD');
const REVALIDATE_SECRET = defineSecret('REVALIDATE_SECRET');
const SMTP_HOST = defineString('SMTP_HOST', { default: 'smtp.gmail.com' });
const SMTP_PORT = defineString('SMTP_PORT', { default: '465' });
// The mailbox that sends (and the SMTP login); Gmail only sends as this address or its verified aliases
const MAIL_FROM = defineString('MAIL_FROM');
const HR_EMAIL = defineString('HR_EMAIL');
const CONTACT_EMAIL = defineString('CONTACT_EMAIL');
const SITE_URL = defineString('SITE_URL', { default: 'http://localhost:3000' });

const ROLES = ['admin', 'hr', 'editor'] as const;
type Role = (typeof ROLES)[number];

const esc = (s: unknown = '') =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// Label/value rows for an email table (empty values skipped)
const rows = (items: [string, unknown][]) =>
  items
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(([k, v]) => `<tr><td style="color:#555">${esc(k)}</td><td>${esc(v)}</td></tr>`)
    .join('');

type Mail = {
  to: { address: string; name?: string };
  replyTo?: { address: string; name?: string };
  subject: string;
  html: string;
  attachment?: { name: string; mimeType: string; content: Buffer };
};

let transport: Transporter | undefined;

async function sendMail(mail: Mail) {
  const password = SMTP_PASSWORD.value().replace(/\s+/g, ''); // Gmail shows App passwords in groups of four
  // Password set to 'dev' (emulators, testing): log the email instead of sending it
  if (!password || password === 'dev') {
    logger.info(`[dev email] to ${mail.to.address}: ${mail.subject}`, {
      attachment: mail.attachment ? `${mail.attachment.name} (${mail.attachment.content.length} bytes)` : null,
    });
    return;
  }
  const port = Number(SMTP_PORT.value());
  transport ??= nodemailer.createTransport({
    host: SMTP_HOST.value(),
    port,
    secure: port === 465,
    auth: { user: MAIL_FROM.value(), pass: password },
  });
  // A failure throws, so the trigger is retried
  await transport.sendMail({
    from: { name: 'FHRM', address: MAIL_FROM.value() },
    to: { name: mail.to.name ?? '', address: mail.to.address },
    ...(mail.replyTo ? { replyTo: { name: mail.replyTo.name ?? '', address: mail.replyTo.address } } : {}),
    subject: mail.subject,
    html: mail.html,
    ...(mail.attachment
      ? { attachments: [{ filename: mail.attachment.name, content: mail.attachment.content, contentType: mail.attachment.mimeType }] }
      : {}),
  });
}

/* ---------- New job application → HR (with resume) + candidate confirmation ---------- */
export const onApplicationCreated = onDocumentCreated(
  { document: 'applications/{id}', secrets: [SMTP_PASSWORD], retry: true, memory: '512MiB' },
  async (event) => {
    const a = event.data?.data();
    if (!a) return;
    const id = event.params.id;

    // Never trust the client for the file: it must sit under this application's folder
    if (typeof a.resumePath !== 'string' || !a.resumePath.startsWith(`resumes/${id}/`)) {
      logger.warn('Application without a valid resume path', { id });
      return;
    }
    const file = getStorage().bucket().file(a.resumePath);
    const [[buffer], [meta]] = await Promise.all([file.download(), file.getMetadata()]);

    await sendMail({
      to: { address: HR_EMAIL.value(), name: 'FHRM HR' },
      replyTo: { address: a.email, name: a.fullName },
      subject: `New application: ${a.position} – ${a.fullName}`,
      html: `<p><b>${esc(a.fullName)}</b> applied for <b>${esc(a.position)}</b>.</p>
        <table cellpadding="4" style="border-collapse:collapse">${rows([
          ['Email', a.email],
          ['Mobile', a.phone],
          ['City', a.city],
          ['Qualification', a.qualification],
          ['Total experience', a.totalExperience],
          ['Relevant experience', a.relevantExperience],
          ['Current employer', a.employer],
          ['Notice period', a.noticePeriod],
          ['Keep for future roles', a.retentionConsent ? 'Yes' : 'No'],
        ])}</table>
        ${a.message ? `<p><b>Additional information</b><br>${esc(a.message).replace(/\n/g, '<br>')}</p>` : ''}
        <p>The resume is attached. <a href="${SITE_URL.value()}/admin/applications?id=${id}">Open in the admin panel</a></p>`,
      attachment: { name: a.resumeName || 'resume.pdf', mimeType: meta.contentType || 'application/pdf', content: buffer },
    });

    await sendMail({
      to: { address: a.email, name: a.fullName },
      subject: 'We have received your application – FHRM',
      html: `<p>Dear ${esc(a.fullName)},</p>
        <p>Thank you for applying for <b>${esc(a.position)}</b> at Fidelity Healthcare Receivables Management.
        Our HR team will review your application and contact you if your profile matches the role.</p>
        <p>Regards,<br>FHRM Human Resources</p>`,
    });
  },
);

/* ---------- Contact form → corporate inbox ---------- */
export const onInquiryCreated = onDocumentCreated(
  { document: 'inquiries/{id}', secrets: [SMTP_PASSWORD], retry: true },
  async (event) => {
    const q = event.data?.data();
    if (!q) return;
    await sendMail({
      to: { address: CONTACT_EMAIL.value() },
      replyTo: { address: q.email, name: q.name },
      subject: `Website enquiry${q.topic ? ` (${q.topic})` : ''} – ${q.name}${q.company ? `, ${q.company}` : ''}`,
      html: `<table cellpadding="4" style="border-collapse:collapse">${rows([
          ['Name', q.name],
          ['Company', q.company],
          ['Email', q.email],
          ['Telephone', q.phone],
          ['Topic', q.topic],
        ])}</table>
        <p>${esc(q.message).replace(/\n/g, '<br>')}</p>
        <p><a href="${SITE_URL.value()}/admin/inquiries">Open in the admin panel</a></p>`,
    });
  },
);

/* ---------- Content changed → refresh the cached pages on the website ---------- */
export const onContentWritten = onDocumentWritten(
  { document: '{collection}/{docId}', secrets: [REVALIDATE_SECRET], retry: true },
  async (event) => {
    const tag = event.params.collection;
    if (!['settings', 'pages', 'leaders', 'jobs', 'gallery', 'milestones'].includes(tag)) return;
    const res = await fetch(`${SITE_URL.value()}/api/revalidate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${REVALIDATE_SECRET.value()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ tags: [tag] }),
    });
    if (!res.ok) throw new Error(`Revalidate ${tag} failed: ${res.status}`);
    logger.info(`Website cache refreshed: ${tag}`);
  },
);

/* ---------- Staff users (admin only) ----------
   users/{uid} is the source of truth for access: the security rules read the role and
   the disabled flag from it, so changes apply at once. The custom claim mirrors the role
   for the admin panel's first render. */
// Checked against users/{uid}, like the rules: a demoted or disabled admin loses access at once
async function requireAdmin(req: CallableRequest) {
  const uid = req.auth?.uid;
  const me = uid ? (await getFirestore().doc(`users/${uid}`).get()).data() : undefined;
  if (!uid || !me || me.disabled || me.role !== 'admin') throw new HttpsError('permission-denied', 'Only an admin can manage users.');
  return uid;
}

async function log(actor: string, action: string, details: Record<string, unknown>) {
  await getFirestore().collection('activity').add({ actor, action, details, at: FieldValue.serverTimestamp() });
}

const ROLE_NAME: Record<Role, string> = { admin: 'Admin', hr: 'HR', editor: 'Editor' };

// A link for the person to set their password, emailed to them. The link is also returned to the admin
// to pass on by hand if the email doesn't go out (emailed: false).
async function invite(email: string, name: string, role: Role) {
  const link = await getAuth().generatePasswordResetLink(email, { url: `${SITE_URL.value()}/admin` });
  try {
    await sendMail({
      to: { address: email, name },
      subject: 'Your FHRM website admin account',
      html: `<p>Hello${name ? ` ${esc(name)}` : ''},</p>
      <p>An account has been set up for you on the FHRM website admin panel with the <b>${ROLE_NAME[role]}</b> role.</p>
      <p><a href="${esc(link)}">Set your password</a> (this link expires after a while; ask an admin for a new one if it does).</p>
      <p>Then sign in at <a href="${SITE_URL.value()}/admin">${SITE_URL.value()}/admin</a>.</p>`,
    });
    return { passwordLink: link, emailed: true };
  } catch (err) {
    logger.error('Invite email failed', { email, err: String(err) });
    return { passwordLink: link, emailed: false };
  }
}

const cleanEmail = (v: unknown) => (typeof v === 'string' ? v.trim().toLowerCase() : '');
const cleanName = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 100) : '');

export const createStaffUser = onCall<{ email: string; name: string; role: Role }>({ secrets: [SMTP_PASSWORD] }, async (req) => {
  const actor = await requireAdmin(req);
  const email = cleanEmail(req.data.email);
  const name = cleanName(req.data.name);
  const role = req.data.role;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !ROLES.includes(role)) {
    throw new HttpsError('invalid-argument', 'A valid email and role are required.');
  }

  let user;
  try {
    user = await getAuth().createUser({ email, displayName: name || undefined, emailVerified: false });
  } catch (err) {
    if ((err as { code?: string }).code === 'auth/email-already-exists') {
      throw new HttpsError('already-exists', 'There is already an account with this email.');
    }
    throw err;
  }
  await getAuth().setCustomUserClaims(user.uid, { role });
  await getFirestore().doc(`users/${user.uid}`).set({ email, name, role, disabled: false, createdAt: FieldValue.serverTimestamp() });
  await log(actor, 'user.create', { uid: user.uid, email, role });
  // The account exists from here on: a failed invite must not report the whole action as failed
  try {
    return { uid: user.uid, ...(await invite(email, name, role)) };
  } catch (err) {
    logger.error('Could not create the password link', { email, err: String(err) });
    return { uid: user.uid, passwordLink: null, emailed: false };
  }
});

export const updateStaffUser = onCall<{ uid: string; name?: string; role?: Role; disabled?: boolean }>(async (req) => {
  const actor = await requireAdmin(req);
  const { uid, role, disabled } = req.data;
  const name = req.data.name === undefined ? undefined : cleanName(req.data.name);
  if (typeof uid !== 'string' || !uid) throw new HttpsError('invalid-argument', 'Missing user.');
  if (role !== undefined && !ROLES.includes(role)) throw new HttpsError('invalid-argument', 'Unknown role.');
  if (uid === actor && (disabled || (role && role !== 'admin'))) {
    throw new HttpsError('failed-precondition', 'You cannot remove your own admin access.');
  }

  const ref = getFirestore().doc(`users/${uid}`);
  if (!(await ref.get()).exists) throw new HttpsError('not-found', 'This user is not set up as staff.');

  // Firestore first: the rules read it, so access changes the moment this lands
  const patch = {
    ...(name !== undefined ? { name } : {}),
    ...(role ? { role } : {}),
    ...(typeof disabled === 'boolean' ? { disabled } : {}),
    updatedAt: FieldValue.serverTimestamp(),
  };
  await ref.set(patch, { merge: true });

  if (role) await getAuth().setCustomUserClaims(uid, { role });
  if (typeof disabled === 'boolean' || name !== undefined) {
    await getAuth().updateUser(uid, {
      ...(typeof disabled === 'boolean' ? { disabled } : {}),
      ...(name !== undefined ? { displayName: name || null } : {}),
    });
  }
  // Sign them out everywhere when access is reduced
  if (disabled || role) await getAuth().revokeRefreshTokens(uid);

  await log(actor, 'user.update', { uid, ...(name !== undefined ? { name } : {}), ...(role ? { role } : {}), ...(typeof disabled === 'boolean' ? { disabled } : {}) });
  return { ok: true };
});

export const resendStaffInvite = onCall<{ uid: string }>({ secrets: [SMTP_PASSWORD] }, async (req) => {
  const actor = await requireAdmin(req);
  const snap = await getFirestore().doc(`users/${req.data.uid}`).get();
  const u = snap.data();
  if (!u) throw new HttpsError('not-found', 'This user is not set up as staff.');
  if (u.disabled) throw new HttpsError('failed-precondition', 'Enable the account before sending a new link.');
  const result = await invite(u.email, u.name ?? '', u.role);
  await log(actor, 'user.invite', { uid: req.data.uid, email: u.email });
  return result;
});

/* ---------- Reply to a contact form enquiry from the admin panel ----------
   Emails the person who wrote in, then marks the enquiry as replied for good (the security
   rules stop staff changing a replied enquiry). A short lock stops two staff members
   sending a reply to the same enquiry at the same moment. */
const REPLY_LOCK_MS = 2 * 60 * 1000;

const htmlText = (s: string) => esc(s).replace(/\n/g, '<br>');

export const replyToInquiry = onCall<{ id: string; subject: string; message: string }>({ secrets: [SMTP_PASSWORD] }, async (req) => {
  const uid = req.auth?.uid;
  const db = getFirestore();
  const me = uid ? (await db.doc(`users/${uid}`).get()).data() : undefined;
  if (!uid || !me || me.disabled || !ROLES.includes(me.role)) throw new HttpsError('permission-denied', 'Only FHRM staff can reply to enquiries.');

  const id = typeof req.data.id === 'string' ? req.data.id : '';
  const subject = typeof req.data.subject === 'string' ? req.data.subject.trim().replace(/\s+/g, ' ') : '';
  const message = typeof req.data.message === 'string' ? req.data.message.trim() : '';
  if (!id || !subject || subject.length > 200) throw new HttpsError('invalid-argument', 'Enter a subject (up to 200 characters).');
  if (!message || message.length > 5000) throw new HttpsError('invalid-argument', 'Write a message (up to 5,000 characters).');

  const ref = db.doc(`inquiries/${id}`);
  const q = await db.runTransaction(async (tx) => {
    const data = (await tx.get(ref)).data();
    if (!data) throw new HttpsError('not-found', 'This enquiry no longer exists.');
    if (data.status === 'replied') throw new HttpsError('failed-precondition', 'This enquiry has already been replied to.');
    const lockedAt = data.replyLock?.at?.toMillis?.() ?? 0;
    if (data.replyLock && data.replyLock.uid !== uid && Date.now() - lockedAt < REPLY_LOCK_MS) {
      throw new HttpsError('failed-precondition', 'Someone else is sending a reply to this enquiry right now.');
    }
    tx.update(ref, { replyLock: { uid, at: FieldValue.serverTimestamp() } });
    return data;
  });

  const received = q.createdAt?.toDate?.()
    ? q.createdAt.toDate().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })
    : '';
  try {
    await sendMail({
      to: { address: q.email, name: q.name },
      replyTo: { address: CONTACT_EMAIL.value(), name: 'FHRM' },
      subject,
      html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#1d2433">
        <p>${htmlText(message)}</p>
        <hr style="border:0;border-top:1px solid #dde1ea;margin:24px 0 12px">
        <p style="color:#6b7280;font-size:12px;margin:0 0 4px">${received ? `On ${esc(received)}, you` : 'You'} wrote to us through the FHRM website${q.topic ? ` (${esc(q.topic)})` : ''}:</p>
        <blockquote style="margin:0;padding-left:12px;border-left:3px solid #dde1ea;color:#6b7280;font-size:12px">${htmlText(q.message ?? '')}</blockquote>
      </div>`,
    });
  } catch (err) {
    logger.error('Enquiry reply failed', { id, err: String(err) });
    await ref.update({ replyLock: FieldValue.delete() });
    throw new HttpsError('unavailable', 'The email could not be sent, so nothing was changed. Please try again.');
  }

  const by = me.name || me.email || '';
  await ref.update({
    status: 'replied',
    reply: { subject, message, by, byEmail: me.email ?? '', at: FieldValue.serverTimestamp() },
    replyLock: FieldValue.delete(),
    updatedAt: FieldValue.serverTimestamp(),
    updatedBy: me.email ?? '',
  });
  return { ok: true };
});

/* ---------- Daily clean-up: resumes without an application, old form send counts ---------- */
// The website's server stores a resume only together with its application, but a failed save, an
// application deleted outside the admin panel, or uploads from before that change can leave files.
export const cleanUpForms = onSchedule({ schedule: 'every day 03:30', timeZone: 'Asia/Kolkata' }, async () => {
  const db = getFirestore();
  const dayAgo = Date.now() - 24 * 3_600_000;

  const [files] = await getStorage().bucket().getFiles({ prefix: 'resumes/' });
  const byApplication = new Map<string, typeof files>();
  for (const f of files) {
    const id = f.name.split('/')[1];
    if (id) byApplication.set(id, [...(byApplication.get(id) ?? []), f]);
  }
  let removed = 0;
  for (const [id, group] of byApplication) {
    // Leave anything newer than a day: its application may still be on its way
    if (group.some((f) => Date.parse(String(f.metadata.timeCreated)) > dayAgo)) continue;
    if ((await db.doc(`applications/${id}`).get()).exists) continue;
    await Promise.all(group.map((f) => f.delete({ ignoreNotFound: true })));
    removed += group.length;
  }

  const old = await db.collection('rateLimits').where('expireAt', '<', new Date()).limit(500).get();
  const batch = db.batch();
  old.docs.forEach((d) => batch.delete(d.ref));
  if (!old.empty) await batch.commit();

  logger.info('Form clean-up done', { orphanResumes: removed, rateLimitDocs: old.size });
});

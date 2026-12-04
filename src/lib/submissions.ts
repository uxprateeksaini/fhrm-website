import { createHash } from 'node:crypto';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { db } from './firebase-admin';

// Website form submissions are accepted only here, on the server (the security rules refuse
// them from browsers). This file checks every field the way firestore.rules used to, and
// limits how often one visitor, and everyone together, can send a form.

export class FormError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

/* ---------- Field checks (same as main.js in the browser, enforced here) ---------- */

const HTML = /(<\s*[a-z!/?]|javascript\s*:)/i;
const LETTERS = /^[\p{L}\p{M} ]+$/u;
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export function field(fd: FormData, name: string, label: string, max: number, required = false) {
  const raw = fd.get(name);
  const v = typeof raw === 'string' ? raw.trim() : '';
  if (required && !v) throw new FormError(`Please fill in ${label}.`);
  if (v.length > max) throw new FormError(`${label} is too long (at most ${max} characters).`);
  if (HTML.test(v)) throw new FormError(`${label} cannot contain HTML or links to scripts.`);
  return v;
}

export function name(fd: FormData, key: string, label: string, max: number) {
  const v = field(fd, key, label, max, true);
  if (!LETTERS.test(v) || v.replace(/\s/g, '').length < 2) throw new FormError(`Please enter ${label} using letters only.`);
  return v;
}

export function email(fd: FormData, key: string) {
  const v = field(fd, key, 'your email', 100, true);
  if (!EMAIL.test(v)) throw new FormError('Please enter a valid email address.');
  return v;
}

export function phone(fd: FormData, key: string, required: boolean) {
  const v = field(fd, key, 'the phone number', 20, required);
  if (!v) return v;
  const digits = v.replace(/\D/g, '').length;
  if (/[^\d\s+\-()]/.test(v) || digits < 7 || digits > 15) throw new FormError('Enter a valid phone number (7–15 digits).');
  return v;
}

export function oneOf(fd: FormData, key: string, label: string, options: readonly string[]) {
  const v = field(fd, key, label, 200, true);
  if (!options.includes(v)) throw new FormError(`Please choose ${label} from the list.`);
  return v;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

// "3.6" (years.months) -> "3 years 6 months"; 0–60 years, 0–11 months
export function experience(fd: FormData, key: string, label: string, required: boolean) {
  const v = field(fd, key, label, 5, required);
  if (!v) return v;
  const m = /^(\d{1,2})(?:\.(\d{1,2}))?$/.exec(v);
  const years = m ? Number(m[1]) : NaN;
  const months = m ? Number(m[2] ?? 0) : NaN;
  if (!m || years > 60 || months > 11 || (years === 60 && months > 0)) {
    throw new FormError(`${label}: enter years or years.months, 0 to 60 years and 0 to 11 months (e.g. 3.6).`);
  }
  if (!months) return plural(years, 'year');
  return years ? `${plural(years, 'year')} ${plural(months, 'month')}` : plural(months, 'month');
}

// "54" -> "54 days"; optional
export function noticePeriod(fd: FormData, key: string) {
  const v = field(fd, key, 'Notice period', 3);
  if (!v) return v;
  if (!/^\d{1,3}$/.test(v) || Number(v) > 365) throw new FormError('Notice period can be 0 to 365 days.');
  return plural(Number(v), 'day');
}

/* ---------- Resume file ---------- */

const MAX_RESUME = 5 * 1024 * 1024;
const RESUME_TYPES: Record<string, { type: string; magic: number[] }> = {
  pdf: { type: 'application/pdf', magic: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  doc: { type: 'application/msword', magic: [0xd0, 0xcf, 0x11, 0xe0] }, // old Word file
  docx: { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', magic: [0x50, 0x4b, 0x03, 0x04] }, // zip
};

export async function resume(fd: FormData) {
  const file = fd.get('resume');
  if (!(file instanceof File) || file.size === 0) throw new FormError('Please attach your resume.');
  if (file.size > MAX_RESUME) throw new FormError('The resume must be smaller than 5 MB.');
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const kind = RESUME_TYPES[ext];
  if (!kind) throw new FormError('The resume must be a PDF, DOC or DOCX file.');
  const bytes = Buffer.from(await file.arrayBuffer());
  // The file's first bytes must match its type, so a renamed file of another kind is refused
  if (!kind.magic.every((b, i) => bytes[i] === b)) throw new FormError('This file does not look like a real PDF, DOC or DOCX.');
  const safeName = file.name.replace(/[^\w.\- ]+/g, '_').slice(-120) || `resume.${ext}`;
  return { bytes, contentType: kind.type, safeName };
}

/* ---------- How often forms can be sent ---------- */

// Per visitor (by IP address) and for everyone together, per clock hour. The overall cap keeps
// the inbox and the email quota safe even if a bot rotates its address.
const LIMITS = {
  inquiry: { perVisitor: 5, total: 40 },
  application: { perVisitor: 5, total: 100 },
} as const;
export type FormKind = keyof typeof LIMITS;

// The visitor's address. On Firebase App Hosting, x-fah-client-ip is set by the platform (a value a
// visitor sends in it is replaced). X-Forwarded-For there reads "<anything the visitor sent>, visitor,
// load balancer, Google front end", so without that header the visitor is the third address from the end.
export function visitorIp(headers: Headers) {
  const platform = headers.get('x-fah-client-ip')?.trim();
  if (platform) return platform;
  const hops = (headers.get('x-forwarded-for') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return hops.length >= 3 ? hops[hops.length - 3] : (hops[0] ?? 'unknown');
}

export async function checkRate(kind: FormKind, ip: string) {
  const hour = Math.floor(Date.now() / 3_600_000);
  // Only a hash of the address is stored
  const who = createHash('sha256').update(`${process.env.GCLOUD_PROJECT}:${ip}`).digest('hex').slice(0, 24);
  const visitorRef = db.doc(`rateLimits/${kind}-${who}-${hour}`);
  const totalRef = db.doc(`rateLimits/${kind}-all-${hour}`);
  const expireAt = Timestamp.fromMillis((hour + 2) * 3_600_000);

  await db.runTransaction(async (t) => {
    const [visitor, total] = await t.getAll(visitorRef, totalRef);
    if ((visitor.get('count') ?? 0) >= LIMITS[kind].perVisitor || (total.get('count') ?? 0) >= LIMITS[kind].total) {
      throw new FormError('Too many messages have been sent from here in the last hour. Please try again later, or email us.', 429);
    }
    t.set(visitorRef, { count: FieldValue.increment(1), expireAt }, { merge: true });
    t.set(totalRef, { count: FieldValue.increment(1), expireAt }, { merge: true });
  });
}

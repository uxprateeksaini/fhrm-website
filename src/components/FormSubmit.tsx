'use client';

import { useEffect } from 'react';

// Saves the Careers and Contact forms to Firebase. main.js validates the form and,
// when it is valid, fires `site:submit` on it. Firebase loads only at that point,
// so the pages stay light for visitors who never submit.

const RESUME_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const text = (fd: FormData, name: string, max = 200) =>
  String(fd.get(name) ?? '')
    .trim()
    .slice(0, max);

// "3.6" (years.months) -> "3 years 6 months"; main.js has already checked the format
function experience(fd: FormData, name: string) {
  const v = text(fd, name, 5);
  const m = /^(\d{1,2})(?:\.(\d{1,2}))?$/.exec(v);
  if (!m) return v;
  const years = Number(m[1]);
  const months = Number(m[2] ?? 0);
  const part = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
  if (!months) return part(years, 'year');
  return years ? `${part(years, 'year')} ${part(months, 'month')}` : part(months, 'month');
}

// "54" -> "54 days"; empty stays empty (the field is optional)
function notice(fd: FormData) {
  const v = text(fd, 'notice', 3);
  if (!/^\d+$/.test(v)) return v;
  const n = Math.min(365, Number(v));
  return `${n} day${n === 1 ? '' : 's'}`;
}

// The thank-you note fades away after a few seconds; error notes stay until the next try
const NOTE_SECONDS = 5;
const noteTimers = new WeakMap<HTMLElement, number>();

function note(form: HTMLFormElement, message: string, isError: boolean) {
  const el = form.querySelector<HTMLElement>('.form__sent') ?? document.createElement('p');
  clearTimeout(noteTimers.get(el));
  el.className = 'form__sent' + (isError ? ' form__sent--error' : '');
  el.setAttribute('role', isError ? 'alert' : 'status');
  el.textContent = message;
  form.appendChild(el);
  if (isError) return;
  noteTimers.set(
    el,
    window.setTimeout(() => {
      el.classList.add('is-leaving');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => el.remove(), reduce ? 0 : 400);
    }, NOTE_SECONDS * 1000),
  );
}

// The button holds styled spans (hover animation), so keep its markup and put it back afterwards
const buttonMarkup = new WeakMap<HTMLButtonElement, string>();

function busy(form: HTMLFormElement, on: boolean) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  form.setAttribute('aria-busy', String(on));
  if (!button) return;
  button.disabled = on;
  if (on) {
    buttonMarkup.set(button, button.innerHTML);
    button.textContent = 'Sending…';
  } else if (buttonMarkup.has(button)) {
    button.innerHTML = buttonMarkup.get(button)!;
    buttonMarkup.delete(button);
  }
}

async function sendApplication(form: HTMLFormElement) {
  const [{ db, storage }, { collection, doc, serverTimestamp, setDoc }, { ref, uploadBytes }] = await Promise.all([
    import('@/lib/firebase-public'),
    import('firebase/firestore'),
    import('firebase/storage'),
  ]);
  const fd = new FormData(form);
  const file = fd.get('resume') as File;
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const contentType = RESUME_TYPES[ext];
  if (!contentType) throw new Error('Unsupported resume type');

  // The application id is also the resume's folder, which the security rules check
  const id = doc(collection(db, 'applications')).id;
  const safeName = file.name.replace(/[^\w.\- ]+/g, '_').slice(-120);
  const resumePath = `resumes/${id}/${safeName}`;
  await uploadBytes(ref(storage, resumePath), file, { contentType });

  await setDoc(doc(db, 'applications', id), {
    fullName: text(fd, 'full-name', 80),
    email: text(fd, 'email', 100),
    phone: text(fd, 'mobile', 20),
    city: text(fd, 'city', 60),
    position: text(fd, 'position', 150),
    qualification: text(fd, 'qualification', 100),
    totalExperience: experience(fd, 'total-experience'),
    relevantExperience: experience(fd, 'relevant-experience'),
    employer: text(fd, 'employer', 100),
    noticePeriod: notice(fd),
    message: text(fd, 'additional', 1000),
    resumePath,
    resumeName: safeName,
    consent: fd.get('privacy') === 'on',
    retentionConsent: fd.get('retention') === 'on',
    status: 'new',
    createdAt: serverTimestamp(),
  });
  // the confirmation page names the role
  try {
    sessionStorage.setItem('fhrm-applied-role', text(fd, 'position', 150));
  } catch {
    // storage unavailable
  }
  window.location.href = form.getAttribute('action') || '/application-confirmation';
}

async function sendInquiry(form: HTMLFormElement) {
  const [{ db }, { addDoc, collection, serverTimestamp }] = await Promise.all([
    import('@/lib/firebase-public'),
    import('firebase/firestore'),
  ]);
  const fd = new FormData(form);
  await addDoc(collection(db, 'inquiries'), {
    name: text(fd, 'name', 80),
    email: text(fd, 'c-email', 100),
    phone: text(fd, 'telephone', 20),
    company: text(fd, 'company', 100),
    topic: text(fd, 'topic', 100),
    message: text(fd, 'inquiry', 1000),
    status: 'new',
    createdAt: serverTimestamp(),
  });
  form.reset();
  note(form, 'Thank you. We have received your message and will reply by email.', false);
}

export function FormSubmit() {
  useEffect(() => {
    async function onSubmit(e: Event) {
      const form = e.target as HTMLFormElement;
      const kind = form.dataset.form;
      if (kind !== 'application' && kind !== 'inquiry') return;
      form.querySelector('.form__sent')?.remove();
      busy(form, true);
      try {
        if (kind === 'application') await sendApplication(form);
        else await sendInquiry(form);
        if (kind === 'inquiry') busy(form, false);
      } catch (err) {
        console.error(err);
        busy(form, false);
        note(
          form,
          'Sorry, we could not send this. Please check your connection and try again. If it keeps failing, email us instead.',
          true,
        );
      }
    }
    document.addEventListener('site:submit', onSubmit);
    return () => document.removeEventListener('site:submit', onSubmit);
  }, []);
  return null;
}

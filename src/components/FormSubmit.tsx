'use client';

import { useEffect } from 'react';

// Sends the Careers and Contact forms to the server (/api/forms/*). main.js validates the form
// and, when it is valid, fires `site:submit` on it.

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

// The server checks every field again, limits how often forms can be sent, and stores them
class SendError extends Error {}

async function post(form: HTMLFormElement, url: string) {
  const res = await fetch(url, { method: 'POST', body: new FormData(form) });
  if (res.ok) return;
  const { error } = (await res.json().catch(() => ({}))) as { error?: string };
  throw res.status < 500 && error ? new SendError(error) : new Error(`HTTP ${res.status}`);
}

async function sendApplication(form: HTMLFormElement) {
  // main.js already stops this; checked again so a too-large file gets a clear message, not a dropped upload
  const resume = new FormData(form).get('resume');
  if (resume instanceof File && resume.size > 5 * 1024 * 1024) throw new SendError('The resume must be smaller than 5 MB.');
  await post(form, '/api/forms/application');
  // the confirmation page names the role
  try {
    sessionStorage.setItem('fhrm-applied-role', String(new FormData(form).get('position') ?? '').slice(0, 150));
  } catch {
    // storage unavailable
  }
  window.location.href = form.getAttribute('action') || '/application-confirmation';
}

async function sendInquiry(form: HTMLFormElement) {
  await post(form, '/api/forms/inquiry');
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
          err instanceof SendError
            ? err.message
            : 'Sorry, we could not send this. Please check your connection and try again. If it keeps failing, email us instead.',
          true,
        );
      }
    }
    document.addEventListener('site:submit', onSubmit);
    return () => document.removeEventListener('site:submit', onSubmit);
  }, []);
  return null;
}

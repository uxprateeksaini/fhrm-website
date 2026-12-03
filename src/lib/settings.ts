import { cacheLife, cacheTag } from 'next/cache';
import { db } from './firebase-admin';
import { safeUrl } from './sanitize';
import { DEFAULT_SETTINGS, type SiteSettings } from './settings-shared';

export { DEFAULT_SETTINGS, type SiteSettings, type Stat, type Office } from './settings-shared';

const str = (v: unknown, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Only the known fields, as plain values: the document also holds Firestore timestamps
// (updatedAt), which can't be passed to the client components that render the header/footer.
function normalise(d: Record<string, unknown> | undefined): SiteSettings {
  if (!d) return DEFAULT_SETTINGS;
  const offices = Array.isArray(d.offices)
    ? d.offices.map((o: Record<string, unknown>) => ({
        name: str(o?.name, 100),
        lines: Array.isArray(o?.lines) ? o.lines.map((l: unknown) => str(l, 150)).filter(Boolean) : [],
        mapsUrl: safeUrl(o?.mapsUrl),
      }))
    : DEFAULT_SETTINGS.offices;
  const stats = DEFAULT_SETTINGS.stats.map((def, i) => {
    const s = Array.isArray(d.stats) ? (d.stats[i] as Record<string, unknown> | undefined) : undefined;
    return { label: str(s?.label, 80) || def.label, value: str(s?.value, 20) };
  });
  return {
    email: str(d.email, 150) || DEFAULT_SETTINGS.email,
    phone: str(d.phone, 40),
    cin: str(d.cin, 40),
    linkedin: safeUrl(d.linkedin),
    offices: offices.length ? offices : DEFAULT_SETTINGS.offices,
    stats,
  };
}

// Cached and part of the static page; the onContentWritten function refreshes the 'settings' tag on save.
export async function getSettings(): Promise<SiteSettings> {
  'use cache';
  cacheTag('settings');
  try {
    const snap = await db.doc('settings/site').get();
    cacheLife('content');
    return normalise(snap.data());
  } catch (err) {
    // Keep the fallback only briefly, so real values return soon after Firestore is reachable again
    cacheLife('minutes');
    console.error('Could not load site settings, using defaults:', err);
    return DEFAULT_SETTINGS;
  }
}

// Copyright year for the footer: cached, refreshed daily (prerendering can't read the clock directly)
export async function getCurrentYear(): Promise<number> {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

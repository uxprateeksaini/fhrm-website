import { cacheLife, cacheTag } from 'next/cache';
import seed from '../../scripts/seed-content.json';
import { db } from './firebase-admin';
import { cleanRichText, safeUrl } from './sanitize';
import { GALLERY_SIZE, type GalleryId, type GalleryItem, type Leader, type Milestone, type Photo } from './content-shared';

// Website reads for leaders, galleries and milestones. Each is cached and refreshed by
// the onContentWritten function (tags: leaders, gallery, milestones). If Firestore can't
// be reached the pages fall back to the original site content for a few minutes.

const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function photo(v: unknown): Photo | null {
  const p = v as Partial<Photo> | null;
  const src = safeUrl(p?.src);
  if (!src) return null;
  return { src, path: str(p?.path), width: Number(p?.width) || 640, height: Number(p?.height) || 800 };
}

const fallbackLeaders = (): Leader[] =>
  seed.leaders.map((l, i) => ({
    ...l,
    id: `seed-${i}`,
    group: l.group as Leader['group'],
    linkedin: '',
    photo: photo('photo' in l ? l.photo : null),
    visible: true,
    order: i,
  }));

export async function getLeaders(): Promise<Leader[]> {
  'use cache';
  cacheTag('leaders');
  try {
    const snap = await db.collection('leaders').get();
    cacheLife('content');
    return snap.docs
      .map((d) => {
        const l = d.data();
        return {
          id: d.id,
          name: str(l.name, 100),
          role: str(l.role, 150),
          group: l.group === 'featured' ? 'featured' : 'team',
          bio: cleanRichText(l.bio),
          linkedin: safeUrl(l.linkedin),
          photo: photo(l.photo),
          visible: l.visible !== false,
          order: Number(l.order ?? 0),
        } satisfies Leader;
      })
      .filter((l) => l.visible && l.name)
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
  } catch (err) {
    cacheLife('minutes');
    console.error('Could not load leaders:', err);
    return fallbackLeaders();
  }
}

export async function getGallery(id: GalleryId): Promise<GalleryItem[]> {
  'use cache';
  cacheTag('gallery');
  const fallback = seed.gallery[id].map((it) => ({ ...it, path: '' }));
  try {
    const snap = await db.doc(`gallery/${id}`).get();
    cacheLife('content');
    const items = ((snap.data()?.items as unknown[]) ?? [])
      .map((it) => {
        const x = it as Partial<GalleryItem>;
        return { src: safeUrl(x.src), alt: str(x.alt, 200), path: str(x.path) };
      })
      .filter((it) => it.src)
      .slice(0, GALLERY_SIZE);
    // A gallery must fill the four-tile layout; otherwise keep the original photos
    return items.length === GALLERY_SIZE ? items : fallback;
  } catch (err) {
    cacheLife('minutes');
    console.error(`Could not load gallery ${id}:`, err);
    return fallback;
  }
}

export async function getMilestones(): Promise<Milestone[]> {
  'use cache';
  cacheTag('milestones');
  try {
    const snap = await db.collection('milestones').get();
    cacheLife('content');
    return snap.docs
      .map((d) => {
        const m = d.data();
        return {
          id: d.id,
          year: str(m.year, 20),
          title: str(m.title, 150),
          text: str(m.text, 600),
          visible: m.visible !== false,
          order: Number(m.order ?? 0),
        } satisfies Milestone;
      })
      .filter((m) => m.visible && m.year && m.title)
      .sort((a, b) => a.order - b.order);
  } catch (err) {
    cacheLife('minutes');
    console.error('Could not load milestones:', err);
    return [];
  }
}

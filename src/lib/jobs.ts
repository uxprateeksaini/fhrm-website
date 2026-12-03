import { cacheLife, cacheTag } from 'next/cache';
import { cleanRichText as clean } from './sanitize';
import { db } from './firebase-admin';
import type { Job } from './jobs-shared';

// Open roles for the Careers page. Cached; the onContentWritten function refreshes the 'jobs' tag.
export async function getOpenJobs(): Promise<Job[]> {
  'use cache';
  cacheTag('jobs');
  try {
    const snap = await db.collection('jobs').get(); // a handful of documents: filter/sort here, no index needed
    cacheLife('content');
    return snap.docs
      .map((d) => {
        const j = d.data();
        return {
          id: d.id,
          title: String(j.title ?? ''),
          department: j.department,
          location: String(j.location ?? ''),
          experience: String(j.experience ?? ''),
          type: String(j.type ?? ''),
          summary: clean(j.summary),
          responsibilities: clean(j.responsibilities),
          requirements: clean(j.requirements),
          isOpen: j.isOpen === true,
          order: Number(j.order ?? 0),
        } as Job;
      })
      .filter((j) => j.isOpen && j.title)
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  } catch (err) {
    cacheLife('minutes');
    console.error('Could not load jobs:', err);
    return [];
  }
}

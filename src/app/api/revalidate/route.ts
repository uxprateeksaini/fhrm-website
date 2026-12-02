import { revalidateTag } from 'next/cache';

// Called by the onContentWritten Cloud Function whenever site content changes in Firestore,
// so edits show up on the next page load without a rebuild.
const ALLOWED = new Set(['settings', 'pages', 'leaders', 'jobs', 'gallery', 'milestones']);

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const { tags } = (await request.json().catch(() => ({}))) as { tags?: unknown };
  const valid = Array.isArray(tags) ? tags.filter((t): t is string => typeof t === 'string' && ALLOWED.has(t)) : [];
  // expire: 0 → the next visitor gets fresh content straight away
  valid.forEach((tag) => revalidateTag(tag, { expire: 0 }));
  return Response.json({ revalidated: valid });
}

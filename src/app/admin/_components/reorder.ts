'use client';

import { doc, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';

// Move one item up or down, then renumber the whole list 10, 20, 30… in one write
export async function move(collectionName: string, ids: string[], index: number, dir: -1 | 1) {
  const to = index + dir;
  if (to < 0 || to >= ids.length) return;
  const next = [...ids];
  [next[index], next[to]] = [next[to], next[index]];
  const batch = writeBatch(db);
  next.forEach((id, i) => batch.update(doc(db, collectionName, id), { order: (i + 1) * 10 }));
  await batch.commit();
}

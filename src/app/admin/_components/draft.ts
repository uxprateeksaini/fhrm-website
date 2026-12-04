'use client';

// Page-wise editing: every admin page keeps its changes as a local draft, and nothing is
// written to Firestore until “Save changes”. Adds, edits, deletes, show/hide and reordering
// all go out together in one batch, so the website never shows a half-finished edit.

import { useEffect, useRef, useState } from 'react';
import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc, writeBatch, type QuerySnapshot } from 'firebase/firestore';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { db } from '@/lib/firebase-client';
import { useAuth } from './auth';
import { errorMessage, removeImage } from './images';

// ---- Unsaved-changes guard, shared with the navigation in the shell
const dirtyPages = new Set<symbol>();

export function useUnsavedGuard(dirty: boolean) {
  const [key] = useState(() => Symbol('page'));
  useEffect(() => {
    if (!dirty) return;
    dirtyPages.add(key);
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => {
      dirtyPages.delete(key);
      window.removeEventListener('beforeunload', warn);
    };
  }, [dirty, key]);
}

/** Runs `go` straight away when nothing is unsaved; otherwise only after the user agrees to lose the changes. */
export function leavePage(go: () => void) {
  if (dirtyPages.size === 0) return go();
  modals.openConfirmModal({
    title: 'Leave without saving?',
    children: 'You have unsaved changes on this page. If you leave now, they will be lost.',
    labels: { confirm: 'Leave without saving', cancel: 'Stay on this page' },
    confirmProps: { color: 'red' },
    onConfirm: () => {
      dirtyPages.clear();
      go();
    },
  });
}

const failed = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: errorMessage(err, 'You may not have permission, or the connection failed.') });
};

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function useStamp() {
  const { user } = useAuth();
  return () => ({ updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' });
}

// Images uploaded while editing are not referenced by Firestore until saved. Whatever the
// saved data no longer uses (replaced, removed, or uploaded and then discarded) is deleted.
function useUploads() {
  const uploads = useRef<string[]>([]);
  const track = (path: string) => uploads.current.push(path);
  const cleanUp = async (stillUsed: (string | null | undefined)[], candidates: (string | null | undefined)[] = []) => {
    const used = new Set(stillUsed.filter(Boolean));
    const unused = [...new Set([...candidates, ...uploads.current])].filter((p): p is string => !!p && !used.has(p));
    uploads.current = [];
    await Promise.all(unused.map((p) => removeImage(p).catch(() => {})));
  };
  return { uploads, track, cleanUp };
}

// ---- A collection edited as a list (Leadership, Milestones, Jobs)

const NEW = 'new:';
export const newId = () => NEW + Math.random().toString(36).slice(2);
export const isNew = (id: string) => id.startsWith(NEW);

type Item = { id: string; order: number };

type ListOptions<T> = {
  sort: (a: T, b: T) => number;
  /** Order comes from the position in the list (renumbered 10, 20, 30… on save). Otherwise from each item's own order field. */
  renumber: boolean;
  images?: (item: T) => (string | null | undefined)[];
  savedMessage: string;
};

export function useDraftList<T extends Item>(name: string, defaults: Omit<T, 'id'>, opts: ListOptions<T>) {
  const stamp = useStamp();
  const [saved, setSaved] = useState<T[] | null>(null);
  const [items, setItems] = useState<T[] | null>(null);
  const [saving, setSaving] = useState(false);
  const { uploads, track, cleanUp } = useUploads();
  const savedRef = useRef<T[] | null>(null);

  // Keep only the known fields (drops timestamps), in a fixed key order so drafts compare reliably
  const pick = (id: string, data: Record<string, unknown>) => {
    const out: Record<string, unknown> = { id };
    for (const [k, v] of Object.entries(defaults)) out[k] = data[k] ?? v;
    return out as T;
  };

  const show = (snap: QuerySnapshot) => {
    const list = snap.docs.map((d) => pick(d.id, d.data())).sort(opts.sort);
    savedRef.current = list;
    setSaved(list);
    setItems(list);
  };
  const load = async () => show(await getDocs(collection(db, name)));

  useEffect(() => {
    getDocs(collection(db, name)).then(show, failed(`load ${name}`));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);

  // Leaving the page: delete photos uploaded here but never saved
  useEffect(
    () => () => {
      const keep = (savedRef.current ?? []).flatMap((x) => opts.images?.(x) ?? []);
      const used = new Set(keep);
      uploads.current.filter((p) => !used.has(p)).forEach((p) => removeImage(p).catch(() => {}));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const ordered = (list: T[]) => (opts.renumber ? list.map((x, i) => ({ ...x, order: (i + 1) * 10 })) : list);
  const dirty = !!items && !!saved && !same(ordered(items), ordered(saved));

  const edit = (fn: (list: T[]) => T[]) => setItems((cur) => (cur ? fn(cur) : cur));
  const resort = (list: T[]) => (opts.renumber ? list : [...list].sort(opts.sort));

  return {
    items,
    dirty,
    saving,
    trackUpload: track,
    /** Add a new item, or replace the one with the same id */
    upsert: (item: T) =>
      edit((list) => resort(list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item])),
    update: (id: string, patch: Partial<T>) => edit((list) => resort(list.map((x) => (x.id === id ? { ...x, ...patch } : x)))),
    remove: (id: string) => edit((list) => list.filter((x) => x.id !== id)),
    /** Swap with the nearest neighbour in that direction that passes `sameGroup` */
    move: (id: string, dir: -1 | 1, sameGroup: (a: T, b: T) => boolean = () => true) =>
      edit((list) => {
        const i = list.findIndex((x) => x.id === id);
        let j = i + dir;
        while (j >= 0 && j < list.length && !sameGroup(list[i], list[j])) j += dir;
        if (i < 0 || j < 0 || j >= list.length) return list;
        const next = [...list];
        [next[i], next[j]] = [next[j], next[i]];
        return next;
      }),
    /** Drag and drop: put the item where `targetId` is; the items between shift along */
    moveTo: (id: string, targetId: string) =>
      edit((list) => {
        const from = list.findIndex((x) => x.id === id);
        const to = list.findIndex((x) => x.id === targetId);
        if (from < 0 || to < 0 || from === to) return list;
        const next = [...list];
        const [item] = next.splice(from, 1);
        next.splice(to, 0, item);
        return next;
      }),
    discard: async () => {
      await cleanUp((saved ?? []).flatMap((x) => opts.images?.(x) ?? []));
      setItems(saved);
    },
    save: async () => {
      if (!items || !saved) return;
      setSaving(true);
      try {
        const next = ordered(items);
        const before = new Map(saved.map((x) => [x.id, x]));
        const batch = writeBatch(db);
        for (const item of next) {
          const { id, ...data } = item;
          if (isNew(id)) batch.set(doc(collection(db, name)), { ...data, ...stamp(), createdAt: serverTimestamp() });
          else if (!same(item, before.get(id))) batch.update(doc(db, name, id), { ...data, ...stamp() });
        }
        const keep = new Set(next.map((x) => x.id));
        for (const old of saved) if (!keep.has(old.id)) batch.delete(doc(db, name, old.id));
        await batch.commit();
        if (opts.images) await cleanUp(next.flatMap(opts.images), saved.flatMap(opts.images));
        await load();
        notifications.show({ color: 'green', title: 'Changes saved', message: opts.savedMessage });
      } catch (err) {
        failed('save the changes')(err);
      } finally {
        setSaving(false);
      }
    },
  };
}

// ---- One document edited as a form (Home figures, Contact details, galleries)

type DocOptions<T> = {
  /** Shape freshly loaded data, e.g. pad a list to a fixed length */
  normalize?: (value: T) => T;
  prepare?: (value: T) => T;
  /** Return a message to block saving */
  validate?: (value: T) => string | null;
  images?: (value: T) => (string | null | undefined)[];
  /** Empty: no notification (the page shows its own) */
  savedMessage: string;
};

export function useDraftDoc<T extends Record<string, unknown>>(path: string, defaults: T, opts: DocOptions<T>) {
  const stamp = useStamp();
  const [saved, setSaved] = useState<T | null>(null);
  const [form, setForm] = useState<T | null>(null);
  const [saving, setSaving] = useState(false);
  const { track, cleanUp } = useUploads();

  useEffect(() => {
    getDoc(doc(db, path))
      .then((snap) => {
        const data = snap.data() ?? {};
        const raw = Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, data[k] ?? v])) as T;
        const value = opts.normalize ? opts.normalize(raw) : raw;
        setSaved(value);
        setForm(value);
      })
      .catch(failed('load this page'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  const dirty = !!form && !!saved && !same(form, saved);

  return {
    form,
    dirty,
    saving,
    trackUpload: track,
    set: <K extends keyof T>(key: K, value: T[K]) => setForm((f) => (f ? { ...f, [key]: value } : f)),
    setForm,
    discard: async () => {
      await cleanUp(saved ? (opts.images?.(saved) ?? []) : []);
      setForm(saved);
    },
    save: async () => {
      if (!form || !saved) return false;
      const problem = opts.validate?.(form);
      if (problem) {
        notifications.show({ color: 'red', title: 'Not saved', message: problem });
        return false;
      }
      setSaving(true);
      try {
        const clean = opts.prepare ? opts.prepare(form) : form;
        // merge: each page writes only its own fields of a shared document
        await setDoc(doc(db, path), { ...clean, ...stamp() }, { merge: true });
        if (opts.images) await cleanUp(opts.images(clean), opts.images(saved));
        setSaved(clean);
        setForm(clean);
        if (opts.savedMessage) notifications.show({ color: 'green', title: 'Changes saved', message: opts.savedMessage });
        return true;
      } catch (err) {
        failed('save the changes')(err);
        return false;
      } finally {
        setSaving(false);
      }
    },
  };
}

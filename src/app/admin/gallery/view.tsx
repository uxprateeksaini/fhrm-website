'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, Card, Center, FileButton, Group, Image, Loader, SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { GALLERIES, GALLERY_SIZE, type GalleryId, type GalleryItem } from '@/lib/content-shared';
import { useAuth } from '../_components/auth';
import { GALLERY_FIT, IMAGE_ACCEPT, errorMessage, removeImage, uploadImage } from '../_components/images';

// Tile shapes in the page layout, so editors know which photo goes where
const TILE_HINT = ['Large square', 'Wide', 'Small', 'Small'];

export default function GalleryPage() {
  return (
    <>
      <Title order={1} size="h2">
        Photo galleries
      </Title>
      <Text size="sm" c="dimmed" mb="lg">
        Each gallery shows exactly four photos. Replace a photo, describe it for screen readers, then save.
      </Text>
      <Stack gap="lg">
        {GALLERIES.map((g) => (
          <GalleryEditor key={g.id} id={g.id} title={g.title} where={g.where} />
        ))}
      </Stack>
    </>
  );
}

function GalleryEditor({ id, title, where }: { id: GalleryId; title: string; where: string }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState<GalleryItem[] | null>(null);
  const [items, setItems] = useState<GalleryItem[] | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const pending = useRef<string[]>([]);

  useEffect(
    () =>
      onSnapshot(doc(db, 'gallery', id), (snap) => {
        const list = ((snap.data()?.items as GalleryItem[]) ?? []).slice(0, GALLERY_SIZE);
        while (list.length < GALLERY_SIZE) list.push({ src: '', alt: '', path: '' });
        setSaved(list);
        setItems((cur) => cur ?? list);
      }),
    [id],
  );

  if (!items || !saved) {
    return (
      <Card withBorder>
        <Center py="lg">
          <Loader size="sm" />
        </Center>
      </Card>
    );
  }

  const dirty = JSON.stringify(items) !== JSON.stringify(saved);
  const update = (i: number, patch: Partial<GalleryItem>) => setItems(items.map((it, k) => (k === i ? { ...it, ...patch } : it)));

  async function replace(i: number, file: File | null) {
    if (!file) return;
    setBusy(i);
    try {
      const p = await uploadImage(file, `gallery/${id}`, GALLERY_FIT);
      pending.current.push(p.path);
      setItems((cur) => cur!.map((it, k) => (k === i ? { ...it, src: p.src, path: p.path } : it)));
    } catch (err) {
      console.error(err);
      notifications.show({ color: 'red', title: 'Could not upload the photo', message: errorMessage(err) });
    } finally {
      setBusy(null);
    }
  }

  async function save() {
    if (!items) return;
    if (items.some((it) => !it.src || !it.alt.trim())) {
      notifications.show({ color: 'red', message: 'Every tile needs a photo and a short description.' });
      return;
    }
    setSaving(true);
    try {
      const clean = items.map((it) => ({ src: it.src, path: it.path, alt: it.alt.trim().slice(0, 200) }));
      await setDoc(doc(db, 'gallery', id), { items: clean, updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' });
      // Delete photos that are no longer used (replaced ones, and uploads replaced again before saving)
      const used = new Set(clean.map((it) => it.path));
      const unused = [...saved!.map((it) => it.path), ...pending.current].filter((p) => p && !used.has(p));
      pending.current = [];
      await Promise.all(unused.map((p) => removeImage(p).catch(() => {})));
      setSaved(clean);
      setItems(clean);
      notifications.show({ color: 'green', title: 'Saved', message: `${title} will update on the website in a few seconds.` });
    } catch (err) {
      console.error(err);
      notifications.show({ color: 'red', title: 'Not saved', message: 'You may not have permission, or the connection failed.' });
    } finally {
      setSaving(false);
    }
  }

  async function discard() {
    const used = new Set(saved!.map((it) => it.path));
    await Promise.all(pending.current.filter((p) => !used.has(p)).map((p) => removeImage(p).catch(() => {})));
    pending.current = [];
    setItems(saved);
  }

  return (
    <Card withBorder padding="lg">
      <Group justify="space-between" mb="md" align="flex-start">
        <div>
          <Text fw={700}>{title}</Text>
          <Text size="xs" c="dimmed">
            {where}
          </Text>
        </div>
        <Group gap="xs">
          {dirty && (
            <Button variant="default" size="xs" onClick={discard}>
              Discard changes
            </Button>
          )}
          <Button size="xs" onClick={save} loading={saving} disabled={!dirty || busy !== null}>
            Save gallery
          </Button>
        </Group>
      </Group>
      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }}>
        {items.map((it, i) => (
          <Stack key={i} gap={6}>
            {it.src ? (
              <Image src={it.src} alt="" h={140} radius="md" fit="cover" />
            ) : (
              <Center h={140} bg="gray.1" style={{ borderRadius: 12 }}>
                <Text size="xs" c="dimmed">
                  No photo
                </Text>
              </Center>
            )}
            <Group justify="space-between" gap={4}>
              <Text size="xs" c="dimmed">
                {i + 1}. {TILE_HINT[i]}
              </Text>
              <FileButton onChange={(f) => replace(i, f)} accept={IMAGE_ACCEPT}>
                {(props) => (
                  <Button {...props} size="compact-xs" variant="light" loading={busy === i}>
                    Replace
                  </Button>
                )}
              </FileButton>
            </Group>
            <TextInput
              size="xs"
              aria-label={`Description of photo ${i + 1}`}
              placeholder="Describe the photo"
              maxLength={200}
              value={it.alt}
              onChange={(e) => update(i, { alt: e.currentTarget.value })}
            />
          </Stack>
        ))}
      </SimpleGrid>
    </Card>
  );
}

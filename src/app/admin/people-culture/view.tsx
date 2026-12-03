'use client';

import { useState } from 'react';
import { Button, Card, Center, FileButton, Group, Image, Loader, SimpleGrid, Stack, Text, TextInput } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { GALLERIES, GALLERY_SIZE, type GalleryId, type GalleryItem } from '@/lib/content-shared';
import { GALLERY_FIT, IMAGE_ACCEPT, errorMessage, uploadImage } from '../_components/images';
import { useDraftDoc } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

// Tile shapes in the page layout, so editors know which photo goes where
const TILE_HINT = ['Large square', 'Wide', 'Small', 'Small'];

type Gallery = { items: GalleryItem[] };

function useGallery(id: GalleryId) {
  return useDraftDoc<Gallery>(
    `gallery/${id}`,
    { items: [] },
    {
      normalize: ({ items }) => {
        const list = items.slice(0, GALLERY_SIZE).map((it) => ({ src: it.src ?? '', alt: it.alt ?? '', path: it.path ?? '' }));
        while (list.length < GALLERY_SIZE) list.push({ src: '', alt: '', path: '' });
        return { items: list };
      },
      prepare: ({ items }) => ({ items: items.map((it) => ({ src: it.src, alt: it.alt.trim().slice(0, 200), path: it.path })) }),
      images: ({ items }) => items.map((it) => it.path),
      savedMessage: '', // the page shows one message for both galleries
    },
  );
}

export default function PeopleCulturePage() {
  const galleries = { workplace: useGallery('workplace'), events: useGallery('events') };
  const all = Object.values(galleries);
  const [uploading, setUploading] = useState(0);

  const dirty = all.some((g) => g.dirty);
  const saving = all.some((g) => g.saving);

  async function save() {
    const changed = all.filter((g) => g.dirty);
    if (changed.some((g) => g.form?.items.some((it) => !it.src || !it.alt.trim()))) {
      notifications.show({ color: 'red', title: 'Not saved', message: 'Every tile needs a photo and a short description.' });
      return;
    }
    const ok = await Promise.all(changed.map((g) => g.save()));
    if (ok.every(Boolean)) {
      notifications.show({ color: 'green', title: 'Changes saved', message: 'The People & Culture page will update in about a minute.' });
    }
  }

  return (
    <>
      <PageHeader
        title="People & Culture"
        description="The two photo galleries on the People & Culture page. Each shows exactly four photos; describe every photo for screen readers."
        dirty={dirty}
        saving={saving}
        busy={uploading > 0}
        onSave={save}
        onDiscard={() => all.forEach((g) => g.discard())}
      />
      <Stack gap="lg">
        {GALLERIES.map((g) => (
          <GalleryEditor key={g.id} title={g.title} where={g.where} id={g.id} page={galleries[g.id]} onUploading={(d) => setUploading((n) => n + d)} />
        ))}
      </Stack>
    </>
  );
}

type EditorProps = {
  id: GalleryId;
  title: string;
  where: string;
  page: ReturnType<typeof useGallery>;
  onUploading: (delta: 1 | -1) => void;
};

function GalleryEditor({ id, title, where, page, onUploading }: EditorProps) {
  const [busy, setBusy] = useState<number | null>(null);
  const items = page.form?.items;

  if (!items) {
    return (
      <Card withBorder>
        <Center py="lg">
          <Loader size="sm" />
        </Center>
      </Card>
    );
  }

  const update = (i: number, patch: Partial<GalleryItem>) =>
    page.setForm((f) => f && { items: f.items.map((it, k) => (k === i ? { ...it, ...patch } : it)) });

  async function replace(i: number, file: File | null) {
    if (!file) return;
    setBusy(i);
    onUploading(1);
    try {
      const p = await uploadImage(file, `gallery/${id}`, GALLERY_FIT);
      page.trackUpload(p.path);
      update(i, { src: p.src, path: p.path });
    } catch (err) {
      console.error(err);
      notifications.show({ color: 'red', title: 'Could not upload the photo', message: errorMessage(err) });
    } finally {
      setBusy(null);
      onUploading(-1);
    }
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
        {page.dirty && (
          <Text size="xs" c="orange.8" fw={500}>
            Changed – not saved yet
          </Text>
        )}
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

'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Card,
  Center,
  Drawer,
  FileButton,
  Group,
  Image,
  Loader,
  Select,
  Stack,
  Switch,
  Table,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { addDoc, collection, deleteDoc, doc, onSnapshot, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { LEADER_GROUPS, initials, type Leader, type Photo } from '@/lib/content-shared';
import { useAuth } from '../_components/auth';
import { RichText } from '../_components/rich-text';
import { IMAGE_ACCEPT, LEADER_FIT, errorMessage, removeImage, uploadImage } from '../_components/images';
import { move } from '../_components/reorder';

type Draft = Omit<Leader, 'id'> & { id?: string };
const EMPTY: Draft = { name: '', role: '', group: 'team', bio: '', linkedin: '', photo: null, visible: true, order: 1000 };

const fail = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: errorMessage(err, 'You may not have permission, or the connection failed.') });
};

export default function LeadersPage() {
  const { user } = useAuth();
  const [leaders, setLeaders] = useState<Leader[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'leaders'),
        (snap) =>
          setLeaders(
            snap.docs
              .map((d) => ({ ...EMPTY, ...(d.data() as Partial<Leader>), id: d.id }) as Leader)
              .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
          ),
        fail('load leaders'),
      ),
    [],
  );

  const stamp = () => ({ updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' });

  const confirmDelete = (l: Leader) =>
    modals.openConfirmModal({
      title: 'Remove this leader?',
      children: <Text size="sm">{l.name} will be removed from the Leadership page permanently. To hide them for now, switch off “Show”.</Text>,
      labels: { confirm: 'Remove', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: async () => {
        try {
          await deleteDoc(doc(db, 'leaders', l.id));
          await removeImage(l.photo?.path);
        } catch (err) {
          fail('remove the leader')(err);
        }
      },
    });

  return (
    <>
      <Group justify="space-between" mb="lg">
        <div>
          <Title order={1} size="h2">
            Leadership
          </Title>
          <Text size="sm" c="dimmed">
            Profiles on the Leadership page, in the order shown here.
          </Text>
        </div>
        <Button onClick={() => setDraft({ ...EMPTY, order: (leaders?.at(-1)?.order ?? 0) + 10 })}>Add leader</Button>
      </Group>

      {!leaders ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : (
        LEADER_GROUPS.map((g) => {
          const list = leaders.filter((l) => l.group === g.value);
          const ids = list.map((l) => l.id);
          return (
            <Card withBorder p={0} mb="lg" key={g.value}>
              <Text fw={600} px="md" pt="md" pb="xs">
                {g.value === 'featured' ? 'Featured profiles' : 'Leadership team'}
              </Text>
              {!list.length ? (
                <Text c="dimmed" size="sm" px="md" pb="md">
                  Nobody in this group.
                </Text>
              ) : (
                <Table.ScrollContainer minWidth={600}>
                  <Table verticalSpacing="sm">
                    <Table.Tbody>
                      {list.map((l, i) => (
                        <Table.Tr key={l.id} opacity={l.visible ? 1 : 0.55}>
                          <Table.Td w={56}>
                            <Avatar src={l.photo?.src} radius="xl" color="navy">
                              {initials(l.name)}
                            </Avatar>
                          </Table.Td>
                          <Table.Td>
                            <Text fw={600}>{l.name}</Text>
                            <Text size="xs" c="dimmed">
                              {l.role}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <Group gap={6}>
                              {!l.bio && (
                                <Badge color="yellow" variant="light">
                                  No bio
                                </Badge>
                              )}
                              {!l.photo && (
                                <Badge color="gray" variant="light">
                                  No photo
                                </Badge>
                              )}
                            </Group>
                          </Table.Td>
                          <Table.Td>
                            <Switch
                              label="Show"
                              checked={l.visible}
                              onChange={() => updateDoc(doc(db, 'leaders', l.id), { visible: !l.visible, ...stamp() }).catch(fail('update'))}
                            />
                          </Table.Td>
                          <Table.Td>
                            <Group gap={4} justify="flex-end" wrap="nowrap">
                              <ActionIcon
                                variant="subtle"
                                aria-label={`Move ${l.name} up`}
                                disabled={i === 0}
                                onClick={() => move('leaders', ids, i, -1).catch(fail('reorder'))}
                              >
                                ↑
                              </ActionIcon>
                              <ActionIcon
                                variant="subtle"
                                aria-label={`Move ${l.name} down`}
                                disabled={i === list.length - 1}
                                onClick={() => move('leaders', ids, i, 1).catch(fail('reorder'))}
                              >
                                ↓
                              </ActionIcon>
                              <Button size="xs" variant="default" onClick={() => setDraft(l)}>
                                Edit
                              </Button>
                              <ActionIcon variant="subtle" color="red" aria-label={`Remove ${l.name}`} onClick={() => confirmDelete(l)}>
                                ✕
                              </ActionIcon>
                            </Group>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
              )}
            </Card>
          );
        })
      )}

      <Drawer
        opened={!!draft}
        onClose={() => setDraft(null)}
        position="right"
        size="xl"
        title={<Text fw={700}>{draft?.id ? 'Edit leader' : 'New leader'}</Text>}
      >
        {draft && <LeaderForm key={draft.id ?? 'new'} initial={draft} stamp={stamp} onDone={() => setDraft(null)} />}
      </Drawer>
    </>
  );
}

function LeaderForm({ initial, stamp, onDone }: { initial: Draft; stamp: () => object; onDone: () => void }) {
  const [d, setD] = useState<Draft>(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  // Photos uploaded in this form but not (yet) saved: removed again on cancel
  const pending = useRef<string[]>([]);

  async function pickPhoto(file: File | null) {
    if (!file) return;
    setUploading(true);
    try {
      const photo: Photo = await uploadImage(file, 'leaders', LEADER_FIT);
      pending.current.push(photo.path);
      setD((x) => ({ ...x, photo }));
    } catch (err) {
      fail('upload the photo')(err);
    } finally {
      setUploading(false);
    }
  }

  async function cancel() {
    await Promise.all(pending.current.map((p) => removeImage(p).catch(() => {})));
    onDone();
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    const linkedin = d.linkedin.trim();
    if (linkedin && !/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(linkedin)) {
      notifications.show({ color: 'red', message: 'Enter a LinkedIn link starting with https://www.linkedin.com/' });
      return;
    }
    setSaving(true);
    const { id, ...data } = d;
    const clean = { ...data, name: data.name.trim(), role: data.role.trim(), linkedin, ...stamp() };
    try {
      if (id) await updateDoc(doc(db, 'leaders', id), clean);
      else await addDoc(collection(db, 'leaders'), { ...clean, createdAt: serverTimestamp() });
      // Tidy up: the previous photo, and any uploaded here but replaced before saving
      const keep = d.photo?.path;
      const old = [initial.photo?.path, ...pending.current].filter((p): p is string => !!p && p !== keep);
      await Promise.all(old.map((p) => removeImage(p).catch(() => {})));
      notifications.show({ color: 'green', title: 'Saved', message: 'The Leadership page will update in a few seconds.' });
      onDone();
    } catch (err) {
      fail('save')(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save}>
      <Stack>
        <Group align="flex-start" wrap="nowrap">
          {d.photo ? (
            <Image src={d.photo.src} alt="" w={120} h={150} radius="md" fit="cover" />
          ) : (
            <Center w={120} h={150} bg="navy.8" c="white" style={{ borderRadius: 12, flexShrink: 0 }}>
              <Text fz={32} fw={600}>
                {initials(d.name) || '?'}
              </Text>
            </Center>
          )}
          <Stack gap="xs">
            <Text size="sm" fw={500}>
              Photo
            </Text>
            <Text size="xs" c="dimmed">
              A portrait photo, JPG, PNG or WebP. It is cropped to 4:5 and resized automatically. Without a photo the initials are shown.
            </Text>
            <Group gap="xs">
              <FileButton onChange={pickPhoto} accept={IMAGE_ACCEPT}>
                {(props) => (
                  <Button {...props} size="xs" variant="light" loading={uploading}>
                    {d.photo ? 'Replace photo' : 'Upload photo'}
                  </Button>
                )}
              </FileButton>
              {d.photo && (
                <Button size="xs" variant="subtle" color="red" onClick={() => setD({ ...d, photo: null })}>
                  Remove photo
                </Button>
              )}
            </Group>
          </Stack>
        </Group>

        <TextInput label="Name" required maxLength={100} value={d.name} onChange={(e) => setD({ ...d, name: e.currentTarget.value })} />
        <TextInput label="Job title" required maxLength={150} value={d.role} onChange={(e) => setD({ ...d, role: e.currentTarget.value })} />
        <Select
          label="Where it appears"
          allowDeselect={false}
          data={LEADER_GROUPS}
          value={d.group}
          onChange={(v) => v && setD({ ...d, group: v as Draft['group'] })}
        />
        <TextInput
          label="LinkedIn profile"
          type="url"
          placeholder="https://www.linkedin.com/in/…"
          value={d.linkedin}
          onChange={(e) => setD({ ...d, linkedin: e.currentTarget.value })}
        />
        <RichText label="Biography" value={d.bio} onChange={(v) => setD((x) => ({ ...x, bio: v }))} />
        <Text size="xs" c="dimmed" mt={-8}>
          {d.group === 'team'
            ? 'The first paragraph is shown on the card; “See more” opens the full biography.'
            : 'The full biography is shown beside the photo.'}
        </Text>
        <Switch label="Show on the website" checked={d.visible} onChange={(e) => setD({ ...d, visible: e.currentTarget.checked })} />
        <Group justify="flex-end">
          <Button variant="default" onClick={cancel}>
            Cancel
          </Button>
          <Button type="submit" loading={saving} disabled={uploading}>
            Save
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

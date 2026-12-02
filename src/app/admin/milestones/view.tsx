'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ActionIcon, Button, Card, Center, Group, Loader, Modal, Stack, Switch, Table, Text, TextInput, Textarea, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { addDoc, collection, deleteDoc, doc, onSnapshot, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import type { Milestone } from '@/lib/content-shared';
import { useAuth } from '../_components/auth';
import { move } from '../_components/reorder';

type Draft = Omit<Milestone, 'id'> & { id?: string };
const EMPTY: Draft = { year: '', title: '', text: '', visible: true, order: 1000 };

const fail = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: 'You may not have permission, or the connection failed.' });
};

export default function MilestonesPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Milestone[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'milestones'),
        (snap) =>
          setItems(
            snap.docs
              .map((d) => ({ ...EMPTY, ...(d.data() as Partial<Milestone>), id: d.id }) as Milestone)
              .sort((a, b) => a.order - b.order),
          ),
        fail('load milestones'),
      ),
    [],
  );

  const stamp = () => ({ updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' });
  const ids = (items ?? []).map((m) => m.id);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!draft) return;
    const { id, ...data } = draft;
    const clean = { ...data, year: data.year.trim(), title: data.title.trim(), text: data.text.trim(), ...stamp() };
    setSaving(true);
    try {
      if (id) await updateDoc(doc(db, 'milestones', id), clean);
      else await addDoc(collection(db, 'milestones'), { ...clean, createdAt: serverTimestamp() });
      notifications.show({ color: 'green', title: 'Saved', message: 'The About page will update in a few seconds.' });
      setDraft(null);
    } catch (err) {
      fail('save the milestone')(err);
    } finally {
      setSaving(false);
    }
  }

  const confirmDelete = (m: Milestone) =>
    modals.openConfirmModal({
      title: 'Delete this milestone?',
      children: (
        <Text size="sm">
          “{m.year} – {m.title}” will be removed permanently.
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => deleteDoc(doc(db, 'milestones', m.id)).catch(fail('delete the milestone')),
    });

  return (
    <>
      <Group justify="space-between" mb="lg">
        <div>
          <Title order={1} size="h2">
            Milestones
          </Title>
          <Text size="sm" c="dimmed">
            The timeline under “Our Journey” on the About page, in this order. It stays hidden until you add one.
          </Text>
        </div>
        <Button onClick={() => setDraft({ ...EMPTY, order: (items?.at(-1)?.order ?? 0) + 10 })}>Add milestone</Button>
      </Group>

      {!items ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : !items.length ? (
        <Card withBorder>
          <Text c="dimmed">No milestones yet. Add the first one, e.g. the year FHRM was founded.</Text>
        </Card>
      ) : (
        <Card withBorder p={0}>
          <Table.ScrollContainer minWidth={600}>
            <Table verticalSpacing="sm">
              <Table.Tbody>
                {items.map((m, i) => (
                  <Table.Tr key={m.id} opacity={m.visible ? 1 : 0.55}>
                    <Table.Td w={90}>
                      <Text fw={700} c="red.8">
                        {m.year}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text fw={600}>{m.title}</Text>
                      <Text size="xs" c="dimmed" lineClamp={1}>
                        {m.text}
                      </Text>
                    </Table.Td>
                    <Table.Td w={100}>
                      <Switch
                        label="Show"
                        checked={m.visible}
                        onChange={() => updateDoc(doc(db, 'milestones', m.id), { visible: !m.visible, ...stamp() }).catch(fail('update'))}
                      />
                    </Table.Td>
                    <Table.Td>
                      <Group gap={4} justify="flex-end" wrap="nowrap">
                        <ActionIcon variant="subtle" aria-label="Move up" disabled={i === 0} onClick={() => move('milestones', ids, i, -1).catch(fail('reorder'))}>
                          ↑
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          aria-label="Move down"
                          disabled={i === items.length - 1}
                          onClick={() => move('milestones', ids, i, 1).catch(fail('reorder'))}
                        >
                          ↓
                        </ActionIcon>
                        <Button size="xs" variant="default" onClick={() => setDraft(m)}>
                          Edit
                        </Button>
                        <ActionIcon variant="subtle" color="red" aria-label={`Delete ${m.title}`} onClick={() => confirmDelete(m)}>
                          ✕
                        </ActionIcon>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Card>
      )}

      <Modal opened={!!draft} onClose={() => setDraft(null)} title={<Text fw={700}>{draft?.id ? 'Edit milestone' : 'New milestone'}</Text>}>
        {draft && (
          <form onSubmit={save}>
            <Stack>
              <TextInput
                label="Year"
                description="e.g. 2005, or 2018–2020"
                required
                maxLength={20}
                value={draft.year}
                onChange={(e) => setDraft({ ...draft, year: e.currentTarget.value })}
              />
              <TextInput
                label="Title"
                required
                maxLength={150}
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.currentTarget.value })}
              />
              <Textarea
                label="Description"
                description="One or two sentences"
                autosize
                minRows={3}
                maxLength={600}
                value={draft.text}
                onChange={(e) => setDraft({ ...draft, text: e.currentTarget.value })}
              />
              <Switch label="Show on the website" checked={draft.visible} onChange={(e) => setDraft({ ...draft, visible: e.currentTarget.checked })} />
              <Group justify="flex-end">
                <Button variant="default" onClick={() => setDraft(null)}>
                  Cancel
                </Button>
                <Button type="submit" loading={saving}>
                  Save
                </Button>
              </Group>
            </Stack>
          </form>
        )}
      </Modal>
    </>
  );
}

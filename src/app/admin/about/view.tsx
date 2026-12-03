'use client';

import { useState, type FormEvent } from 'react';
import { ActionIcon, Button, Card, Center, Group, Loader, Modal, Stack, Switch, Table, Text, TextInput, Textarea } from '@mantine/core';
import type { Milestone } from '@/lib/content-shared';
import { isNew, newId, useDraftList } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

const EMPTY: Omit<Milestone, 'id'> = { year: '', title: '', text: '', visible: true, order: 1000 };

export default function AboutPage() {
  const list = useDraftList<Milestone>('milestones', EMPTY, {
    sort: (a, b) => a.order - b.order,
    renumber: true,
    savedMessage: 'The About page will update in about a minute.',
  });
  const [editing, setEditing] = useState<Milestone | null>(null);
  const items = list.items;

  function apply(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    list.upsert({ ...editing, year: editing.year.trim(), title: editing.title.trim(), text: editing.text.trim() });
    setEditing(null);
  }

  return (
    <>
      <PageHeader
        title="About"
        description="The timeline under “Our Journey” on the About page, in this order. It stays hidden until there is at least one milestone."
        dirty={list.dirty}
        saving={list.saving}
        onSave={list.save}
        onDiscard={list.discard}
      >
        <Button variant="light" onClick={() => setEditing({ ...EMPTY, id: newId() })}>
          Add milestone
        </Button>
      </PageHeader>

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
          <Text fw={600} px="md" pt="md" pb="xs">
            Our Journey – milestones
          </Text>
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
                      <Text fw={600}>
                        {m.title}{' '}
                        {isNew(m.id) && (
                          <Text span size="xs" c="blue">
                            (new)
                          </Text>
                        )}
                      </Text>
                      <Text size="xs" c="dimmed" lineClamp={1}>
                        {m.text}
                      </Text>
                    </Table.Td>
                    <Table.Td w={100}>
                      <Switch label="Show" checked={m.visible} onChange={() => list.update(m.id, { visible: !m.visible })} />
                    </Table.Td>
                    <Table.Td>
                      <Group gap={4} justify="flex-end" wrap="nowrap">
                        <ActionIcon variant="subtle" aria-label="Move up" disabled={i === 0} onClick={() => list.move(m.id, -1)}>
                          ↑
                        </ActionIcon>
                        <ActionIcon variant="subtle" aria-label="Move down" disabled={i === items.length - 1} onClick={() => list.move(m.id, 1)}>
                          ↓
                        </ActionIcon>
                        <Button size="xs" variant="default" onClick={() => setEditing(m)}>
                          Edit
                        </Button>
                        <ActionIcon variant="subtle" color="red" aria-label={`Delete ${m.title}`} onClick={() => list.remove(m.id)}>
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

      <Modal opened={!!editing} onClose={() => setEditing(null)} title={<Text fw={700}>{editing && !isNew(editing.id) ? 'Edit milestone' : 'New milestone'}</Text>}>
        {editing && (
          <form onSubmit={apply}>
            <Stack>
              <TextInput
                label="Year"
                description="e.g. 2005, or 2018–2020"
                required
                maxLength={20}
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.currentTarget.value })}
              />
              <TextInput label="Title" required maxLength={150} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.currentTarget.value })} />
              <Textarea
                label="Description"
                description="One or two sentences"
                autosize
                minRows={3}
                maxLength={600}
                value={editing.text}
                onChange={(e) => setEditing({ ...editing, text: e.currentTarget.value })}
              />
              <Switch label="Show on the website" checked={editing.visible} onChange={(e) => setEditing({ ...editing, visible: e.currentTarget.checked })} />
              <Text size="xs" c="dimmed">
                Goes live when you click “Save changes” on the page.
              </Text>
              <Group justify="flex-end">
                <Button variant="default" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit">Apply</Button>
              </Group>
            </Stack>
          </form>
        )}
      </Modal>
    </>
  );
}

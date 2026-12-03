'use client';

import { useState, type FormEvent } from 'react';
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Center,
  Drawer,
  Group,
  Loader,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  Text,
  TextInput,
} from '@mantine/core';
import { DEPARTMENTS, EMPLOYMENT_TYPES, departmentLabel, type Job } from '@/lib/jobs-shared';
import { RichText } from '../_components/rich-text';
import { isNew, newId, useDraftList } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

const EMPTY: Omit<Job, 'id'> = {
  title: '',
  department: 'revenue-cycle-management',
  location: 'Gurugram',
  experience: '',
  type: 'Full-time',
  summary: '',
  responsibilities: '',
  requirements: '',
  isOpen: true,
  order: 100,
};

export default function CareersPage() {
  const list = useDraftList<Job>('jobs', EMPTY, {
    sort: (a, b) => a.order - b.order || a.title.localeCompare(b.title),
    renumber: false,
    savedMessage: 'The Careers page and the application form will update in about a minute.',
  });
  const [editing, setEditing] = useState<Job | null>(null);
  const jobs = list.items;

  function apply(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    list.upsert({ ...editing, title: editing.title.trim(), location: editing.location.trim(), experience: editing.experience.trim() });
    setEditing(null);
  }

  return (
    <>
      <PageHeader
        title="Careers"
        description="Open roles appear on the Careers page and in the application form."
        dirty={list.dirty}
        saving={list.saving}
        onSave={list.save}
        onDiscard={list.discard}
      >
        <Button variant="light" onClick={() => setEditing({ ...EMPTY, id: newId(), order: (jobs?.at(-1)?.order ?? 0) + 10 })}>
          Add job
        </Button>
      </PageHeader>

      {!jobs ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : !jobs.length ? (
        <Card withBorder>
          <Text c="dimmed">No jobs yet. Add the first one.</Text>
        </Card>
      ) : (
        <Card withBorder p={0}>
          <Table.ScrollContainer minWidth={640}>
            <Table verticalSpacing="sm" highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Role</Table.Th>
                  <Table.Th>Department</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {jobs.map((job) => (
                  <Table.Tr key={job.id}>
                    <Table.Td>
                      <Text fw={600}>
                        {job.title}{' '}
                        {isNew(job.id) && (
                          <Text span size="xs" c="blue">
                            (new)
                          </Text>
                        )}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {[job.location, job.experience, job.type].filter(Boolean).join(' · ')}
                      </Text>
                    </Table.Td>
                    <Table.Td>{departmentLabel(job.department)}</Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <Switch checked={job.isOpen} onChange={() => list.update(job.id, { isOpen: !job.isOpen })} aria-label={`Show ${job.title} on the website`} />
                        <Badge color={job.isOpen ? 'green' : 'gray'} variant="light">
                          {job.isOpen ? 'Open' : 'Closed'}
                        </Badge>
                        {!job.summary && (
                          <Badge color="yellow" variant="light">
                            No description
                          </Badge>
                        )}
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs" justify="flex-end" wrap="nowrap">
                        <Button size="xs" variant="default" onClick={() => setEditing(job)}>
                          Edit
                        </Button>
                        <ActionIcon variant="subtle" color="red" aria-label={`Delete ${job.title}`} onClick={() => list.remove(job.id)}>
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

      <Drawer
        opened={!!editing}
        onClose={() => setEditing(null)}
        position="right"
        size="xl"
        title={<Text fw={700}>{editing && !isNew(editing.id) ? 'Edit job' : 'New job'}</Text>}
      >
        {editing && (
          // key: remount the editors when switching between jobs
          <form onSubmit={apply} key={editing.id}>
            <Stack>
              <TextInput label="Job title" required maxLength={100} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.currentTarget.value })} />
              <SimpleGrid cols={{ base: 1, sm: 2 }}>
                <Select
                  label="Department"
                  required
                  allowDeselect={false}
                  data={DEPARTMENTS.map((d) => ({ value: d.slug, label: d.label }))}
                  value={editing.department}
                  onChange={(v) => v && setEditing({ ...editing, department: v as Job['department'] })}
                />
                <Select
                  label="Employment type"
                  allowDeselect={false}
                  data={[...EMPLOYMENT_TYPES]}
                  value={editing.type}
                  onChange={(v) => v && setEditing({ ...editing, type: v })}
                />
                <TextInput label="Location" maxLength={60} value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.currentTarget.value })} />
                <TextInput
                  label="Experience"
                  maxLength={30}
                  placeholder="e.g. 1–3 years"
                  value={editing.experience}
                  onChange={(e) => setEditing({ ...editing, experience: e.currentTarget.value })}
                />
                <NumberInput
                  label="Display order"
                  description="Lower numbers appear first"
                  value={editing.order}
                  onChange={(v) => setEditing({ ...editing, order: Number(v) || 0 })}
                />
                <Switch
                  mt="xl"
                  label="Open (show on the website)"
                  checked={editing.isOpen}
                  onChange={(e) => setEditing({ ...editing, isOpen: e.currentTarget.checked })}
                />
              </SimpleGrid>
              <RichText label="About the role" value={editing.summary} onChange={(v) => setEditing((d) => d && { ...d, summary: v })} />
              <RichText
                label="Key responsibilities"
                value={editing.responsibilities}
                onChange={(v) => setEditing((d) => d && { ...d, responsibilities: v })}
              />
              <RichText label="What we look for" value={editing.requirements} onChange={(v) => setEditing((d) => d && { ...d, requirements: v })} />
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
      </Drawer>
    </>
  );
}

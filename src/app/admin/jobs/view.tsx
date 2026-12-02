'use client';

import { useEffect, useState, type FormEvent } from 'react';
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
  Title,
} from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { addDoc, collection, deleteDoc, doc, onSnapshot, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { DEPARTMENTS, EMPLOYMENT_TYPES, departmentLabel, type Job } from '@/lib/jobs-shared';
import { useAuth } from '../_components/auth';
import { RichText } from '../_components/rich-text';

type Draft = Omit<Job, 'id'> & { id?: string };

const EMPTY: Draft = {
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

const fail = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: 'You may not have permission, or the connection failed.' });
};

export default function JobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  // Live list: changes from other staff show up straight away
  useEffect(
    () =>
      onSnapshot(
        collection(db, 'jobs'),
        (snap) =>
          setJobs(
            snap.docs
              .map((d) => ({ ...EMPTY, ...(d.data() as Partial<Job>), id: d.id }) as Job)
              .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title)),
          ),
        fail('load jobs'),
      ),
    [],
  );

  const stamp = () => ({ updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' });

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!draft) return;
    const { id, ...data } = draft;
    const clean = { ...data, title: data.title.trim(), location: data.location.trim(), experience: data.experience.trim() };
    setSaving(true);
    try {
      if (id) await updateDoc(doc(db, 'jobs', id), { ...clean, ...stamp() });
      else await addDoc(collection(db, 'jobs'), { ...clean, ...stamp(), createdAt: serverTimestamp() });
      notifications.show({ color: 'green', title: 'Saved', message: `${clean.title} is updated on the Careers page.` });
      setDraft(null);
    } catch (err) {
      fail('save the job')(err);
    } finally {
      setSaving(false);
    }
  }

  const toggleOpen = (job: Job) => updateDoc(doc(db, 'jobs', job.id), { isOpen: !job.isOpen, ...stamp() }).catch(fail('update the job'));

  const confirmDelete = (job: Job) =>
    modals.openConfirmModal({
      title: 'Delete this job?',
      children: <Text size="sm">“{job.title}” will be removed permanently. To hide it for now, switch it to Closed instead.</Text>,
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => deleteDoc(doc(db, 'jobs', job.id)).catch(fail('delete the job')),
    });

  return (
    <>
      <Group justify="space-between" mb="lg">
        <div>
          <Title order={1} size="h2">
            Jobs
          </Title>
          <Text size="sm" c="dimmed">
            Open roles appear on the Careers page and in the application form.
          </Text>
        </div>
        <Button onClick={() => setDraft({ ...EMPTY, order: ((jobs?.at(-1)?.order ?? 0) as number) + 10 })}>Add job</Button>
      </Group>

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
                      <Text fw={600}>{job.title}</Text>
                      <Text size="xs" c="dimmed">
                        {[job.location, job.experience, job.type].filter(Boolean).join(' · ')}
                      </Text>
                    </Table.Td>
                    <Table.Td>{departmentLabel(job.department)}</Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <Switch checked={job.isOpen} onChange={() => toggleOpen(job)} aria-label={`Show ${job.title} on the website`} />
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
                        <Button size="xs" variant="default" onClick={() => setDraft(job)}>
                          Edit
                        </Button>
                        <ActionIcon variant="subtle" color="red" aria-label={`Delete ${job.title}`} onClick={() => confirmDelete(job)}>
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
        opened={!!draft}
        onClose={() => setDraft(null)}
        position="right"
        size="xl"
        title={<Text fw={700}>{draft?.id ? 'Edit job' : 'New job'}</Text>}
      >
        {draft && (
          // key: remount the editors when switching between jobs
          <form onSubmit={save} key={draft.id ?? 'new'}>
            <Stack>
              <TextInput
                label="Job title"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.currentTarget.value })}
              />
              <SimpleGrid cols={{ base: 1, sm: 2 }}>
                <Select
                  label="Department"
                  required
                  allowDeselect={false}
                  data={DEPARTMENTS.map((d) => ({ value: d.slug, label: d.label }))}
                  value={draft.department}
                  onChange={(v) => v && setDraft({ ...draft, department: v as Job['department'] })}
                />
                <Select
                  label="Employment type"
                  allowDeselect={false}
                  data={[...EMPLOYMENT_TYPES]}
                  value={draft.type}
                  onChange={(v) => v && setDraft({ ...draft, type: v })}
                />
                <TextInput
                  label="Location"
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.currentTarget.value })}
                />
                <TextInput
                  label="Experience"
                  placeholder="e.g. 1–3 years"
                  value={draft.experience}
                  onChange={(e) => setDraft({ ...draft, experience: e.currentTarget.value })}
                />
                <NumberInput
                  label="Display order"
                  description="Lower numbers appear first"
                  value={draft.order}
                  onChange={(v) => setDraft({ ...draft, order: Number(v) || 0 })}
                />
                <Switch
                  mt="xl"
                  label="Open (show on the website)"
                  checked={draft.isOpen}
                  onChange={(e) => setDraft({ ...draft, isOpen: e.currentTarget.checked })}
                />
              </SimpleGrid>
              <RichText label="About the role" value={draft.summary} onChange={(v) => setDraft((d) => d && { ...d, summary: v })} />
              <RichText
                label="Key responsibilities"
                value={draft.responsibilities}
                onChange={(v) => setDraft((d) => d && { ...d, responsibilities: v })}
              />
              <RichText
                label="What we look for"
                value={draft.requirements}
                onChange={(v) => setDraft((d) => d && { ...d, requirements: v })}
              />
              <Group justify="flex-end">
                <Button variant="default" onClick={() => setDraft(null)}>
                  Cancel
                </Button>
                <Button type="submit" loading={saving}>
                  Save job
                </Button>
              </Group>
            </Stack>
          </form>
        )}
      </Drawer>
    </>
  );
}

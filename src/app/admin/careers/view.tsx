'use client';

import { useState, type DragEvent, type FormEvent } from 'react';
import {
  ActionIcon,
  Anchor,
  Badge,
  Button,
  Card,
  Center,
  Drawer,
  Group,
  Loader,
  Pagination,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  Text,
  TextInput,
} from '@mantine/core';
import { CUSTOM_DEPARTMENT_OK, DEPARTMENTS, EMPLOYMENT_TYPES, departmentLabel, departmentsOf, type Job } from '@/lib/jobs-shared';
import { RichText } from '../_components/rich-text';
import { isNew, newId, useDraftList } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

const PAGE_SIZE = 10;
const NEW_DEPT = '__new';

type Show = 'all' | 'open' | 'closed';
const matches = (show: Show) => (j: Job) => show === 'all' || (show === 'open') === j.isOpen;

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
    // The list order is the website order: ↑ ↓ move a job, saved as 10, 20, 30…
    renumber: true,
    savedMessage: 'The Careers page and the application form will update in about a minute.',
  });
  const [editing, setEditing] = useState<Job | null>(null);
  // Typing a new department name instead of picking one
  const [newDept, setNewDept] = useState(false);
  const [show, setShow] = useState<Show>('all');
  const [page, setPage] = useState(1);
  // Drag and drop: the row being dragged, and the row it is over
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const jobs = list.items;

  // The filter only changes what is listed; moving a job moves it among the jobs listed,
  // so in “Open” the order is exactly the website's order
  const visible = (jobs ?? []).filter(matches(show));
  const pages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const first = (current - 1) * PAGE_SIZE;
  const rows = visible.slice(first, first + PAGE_SIZE);
  const count = (v: Show) => (jobs ?? []).filter(matches(v)).length;
  const indexOf = (id: string) => visible.findIndex((j) => j.id === id);

  // ↑ ↓: swap with the next job in this list; follow it onto the next page if it moves there
  function step(job: Job, dir: -1 | 1) {
    list.move(job.id, dir, (_, b) => matches(show)(b));
    setPage(Math.floor((indexOf(job.id) + dir) / PAGE_SIZE) + 1);
  }

  const drag = {
    start: (job: Job) => (e: DragEvent) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', job.id); // Firefox needs data to start a drag
      setDragId(job.id);
    },
    over: (job: Job) => (e: DragEvent) => {
      if (!dragId || dragId === job.id) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (overId !== job.id) setOverId(job.id);
    },
    drop: (job: Job) => (e: DragEvent) => {
      e.preventDefault();
      if (dragId && dragId !== job.id) list.moveTo(dragId, job.id);
      setDragId(null);
      setOverId(null);
    },
    end: () => {
      setDragId(null);
      setOverId(null);
    },
  };
  // A line where the dragged job will land: above the row when moving up, below when moving down
  const dropLine = (job: Job) => {
    if (!dragId || overId !== job.id) return undefined;
    const down = indexOf(dragId) < indexOf(job.id);
    return { boxShadow: `inset 0 ${down ? -3 : 3}px 0 var(--mantine-color-navy-6, #2f3f8f)` };
  };

  const departments = departmentsOf(jobs ?? []);
  const deptName = editing?.department.replace(/\s+/g, ' ').trim() ?? '';
  const deptError =
    newDept && deptName && !CUSTOM_DEPARTMENT_OK.test(deptName)
      ? 'Use 2–60 letters or numbers; & , . - are allowed.'
      : null;

  function open(job: Job) {
    setNewDept(false);
    setEditing(job);
  }

  function apply(e: FormEvent) {
    e.preventDefault();
    if (!editing || deptError) return;
    // A typed name that matches an existing department (any case) uses that department
    const same = departments.find((d) => d.label.toLowerCase() === deptName.toLowerCase() || d.slug === deptName.toLowerCase());
    const department = same ? same.slug : deptName;
    const adding = !jobs?.some((j) => j.id === editing.id);
    list.upsert({
      ...editing,
      department,
      title: editing.title.trim(),
      location: editing.location.trim(),
      experience: editing.experience.trim(),
    });
    setEditing(null);
    // a new job goes to the end of the list: show it
    if (adding) {
      setShow('all');
      setPage(Math.ceil(((jobs?.length ?? 0) + 1) / PAGE_SIZE));
    }
  }

  return (
    <>
      <PageHeader
        title="Careers"
        description="Open jobs appear on the Careers page and in the application form, in the order of this list. Drag a job by ⠿, or use ↑ ↓, to move it."
        dirty={list.dirty}
        saving={list.saving}
        onSave={list.save}
        onDiscard={list.discard}
      >
        <Button variant="light" onClick={() => open({ ...EMPTY, id: newId(), order: (jobs?.at(-1)?.order ?? 0) + 10 })}>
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
        <>
        <Group justify="space-between" mb="sm">
          <SegmentedControl
            value={show}
            onChange={(v) => {
              setShow(v as Show);
              setPage(1);
            }}
            data={[
              { value: 'all', label: `All (${count('all')})` },
              { value: 'open', label: `Open (${count('open')})` },
              { value: 'closed', label: `Closed (${count('closed')})` },
            ]}
          />
          {visible.length > PAGE_SIZE && (
            <Text size="sm" c="dimmed">
              {first + 1}–{first + rows.length} of {visible.length}
            </Text>
          )}
        </Group>
        {!rows.length ? (
          <Card withBorder>
            <Text c="dimmed">{show === 'open' ? 'No open jobs. The Careers page shows no openings.' : 'No closed jobs.'}</Text>
          </Card>
        ) : (
        <Card withBorder p={0}>
          <Table.ScrollContainer minWidth={640}>
            <Table verticalSpacing="sm" highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th w={36} />
                  <Table.Th w={40}>#</Table.Th>
                  <Table.Th>Role</Table.Th>
                  <Table.Th>Department</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {rows.map((job) => {
                  const i = indexOf(job.id);
                  return (
                  <Table.Tr
                    key={job.id}
                    draggable
                    onDragStart={drag.start(job)}
                    onDragOver={drag.over(job)}
                    onDrop={drag.drop(job)}
                    onDragEnd={drag.end}
                    style={{ opacity: dragId === job.id ? 0.4 : 1, ...dropLine(job) }}
                  >
                    <Table.Td>
                      <Text c="dimmed" fz="lg" lh={1} style={{ cursor: 'grab', userSelect: 'none' }} title="Drag to move" aria-hidden="true">
                        ⠿
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed" fw={600}>
                        {i + 1}
                      </Text>
                    </Table.Td>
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
                      <Group gap={4} justify="flex-end" wrap="nowrap">
                        <ActionIcon variant="subtle" aria-label={`Move ${job.title} up`} disabled={i === 0} onClick={() => step(job, -1)}>
                          ↑
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          aria-label={`Move ${job.title} down`}
                          disabled={i === visible.length - 1}
                          onClick={() => step(job, 1)}
                        >
                          ↓
                        </ActionIcon>
                        <Button size="xs" variant="default" onClick={() => open(job)}>
                          Edit
                        </Button>
                        <ActionIcon variant="subtle" color="red" aria-label={`Delete ${job.title}`} onClick={() => list.remove(job.id)}>
                          ✕
                        </ActionIcon>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Card>
        )}
        {pages > 1 && (
          <Group justify="center" mt="md">
            <Pagination total={pages} value={current} onChange={setPage} />
          </Group>
        )}
        </>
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
                {newDept ? (
                  <TextInput
                    label="New department"
                    description={
                      <Anchor
                        component="button"
                        type="button"
                        size="xs"
                        onClick={() => {
                          setNewDept(false);
                          setEditing({ ...editing, department: DEPARTMENTS[0].slug });
                        }}
                      >
                        ← Pick from the list instead
                      </Anchor>
                    }
                    placeholder="e.g. Medical Coding"
                    required
                    maxLength={60}
                    data-autofocus
                    value={editing.department}
                    error={deptError}
                    onChange={(e) => setEditing({ ...editing, department: e.currentTarget.value })}
                  />
                ) : (
                  <Select
                    label="Department"
                    description="Pick one, or add a new department"
                    required
                    allowDeselect={false}
                    data={[
                      ...departments.map((d) => ({ value: d.slug, label: d.label })),
                      { value: NEW_DEPT, label: '+ Add a new department…' },
                    ]}
                    value={editing.department}
                    onChange={(v) => {
                      if (v === NEW_DEPT) {
                        setNewDept(true);
                        setEditing({ ...editing, department: '' });
                      } else if (v) setEditing({ ...editing, department: v });
                    }}
                  />
                )}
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
                <Switch
                  mt="xs"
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
                A new job is added at the bottom of the list; move it with ↑ ↓. Goes live when you click “Save changes” on the page.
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

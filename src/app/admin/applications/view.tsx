'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Anchor,
  Badge,
  Button,
  Card,
  Center,
  Drawer,
  Group,
  Loader,
  Select,
  SimpleGrid,
  Stack,
  Table,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, updateDoc, type Timestamp } from 'firebase/firestore';
import { deleteObject, getBlob, ref } from 'firebase/storage';
import { db, storage } from '@/lib/firebase-client';
import { useAuth } from '../_components/auth';

const STATUSES = [
  { value: 'new', label: 'New', color: 'blue' },
  { value: 'reviewing', label: 'Reviewing', color: 'yellow' },
  { value: 'shortlisted', label: 'Shortlisted', color: 'teal' },
  { value: 'hired', label: 'Hired', color: 'green' },
  { value: 'rejected', label: 'Not selected', color: 'gray' },
] as const;
const statusOf = (v: string) => STATUSES.find((s) => s.value === v) ?? STATUSES[0];

// Newest first; older ones beyond this stay in the database
const MAX_ROWS = 300;

type Application = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  position: string;
  qualification: string;
  totalExperience: string;
  relevantExperience?: string;
  employer?: string;
  noticePeriod?: string;
  message?: string;
  resumePath: string;
  resumeName: string;
  retentionConsent?: boolean;
  status: string;
  notes?: string;
  createdAt?: Timestamp | null;
};

const when = (t?: Timestamp | null) =>
  t ? t.toDate().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '–';

const fail = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: 'You may not have permission, or the connection failed.' });
};

export default function ApplicationsPage() {
  const { user } = useAuth();
  const [apps, setApps] = useState<Application[] | null>(null);
  // Opened from the link in the HR email (/admin/applications?id=…). Safe on first render:
  // the drawer only shows once the list has loaded on the client.
  const [openId, setOpenId] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('id'),
  );
  const [status, setStatus] = useState<string | null>(null);
  const [position, setPosition] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'applications'), orderBy('createdAt', 'desc'), limit(MAX_ROWS)),
        (snap) => setApps(snap.docs.map((d) => ({ ...(d.data() as Omit<Application, 'id'>), id: d.id }))),
        fail('load applications'),
      ),
    [],
  );

  const positions = useMemo(() => [...new Set((apps ?? []).map((a) => a.position))].sort(), [apps]);
  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (apps ?? []).filter(
      (a) =>
        (!status || a.status === status) &&
        (!position || a.position === position) &&
        (!q || [a.fullName, a.email, a.phone, a.city].some((v) => v?.toLowerCase().includes(q))),
    );
  }, [apps, status, position, search]);

  const current = apps?.find((a) => a.id === openId) ?? null;

  return (
    <>
      <Group justify="space-between" mb="lg" align="flex-end">
        <div>
          <Title order={1} size="h2">
            Applications
          </Title>
          <Text size="sm" c="dimmed">
            Resumes submitted from the Careers page. HR also gets each one by email.
          </Text>
        </div>
      </Group>

      <Group mb="md" gap="sm" align="flex-end">
        <TextInput
          label="Search"
          placeholder="Name, email, phone or city"
          maxLength={100}
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          w={260}
        />
        <Select label="Status" placeholder="All" clearable data={STATUSES.map(({ value, label }) => ({ value, label }))} value={status} onChange={setStatus} w={170} />
        <Select label="Position" placeholder="All" clearable searchable data={positions} value={position} onChange={setPosition} w={260} />
      </Group>

      {!apps ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : !shown.length ? (
        <Card withBorder>
          <Text c="dimmed">{apps.length ? 'No applications match these filters.' : 'No applications yet.'}</Text>
        </Card>
      ) : (
        <Card withBorder p={0}>
          <Table.ScrollContainer minWidth={720}>
            <Table verticalSpacing="sm" highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Candidate</Table.Th>
                  <Table.Th>Position</Table.Th>
                  <Table.Th>Experience</Table.Th>
                  <Table.Th>Received</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {shown.map((a) => {
                  const s = statusOf(a.status);
                  return (
                    <Table.Tr key={a.id} onClick={() => setOpenId(a.id)} style={{ cursor: 'pointer' }}>
                      <Table.Td>
                        <Anchor component="button" type="button" fw={600} onClick={() => setOpenId(a.id)}>
                          {a.fullName}
                        </Anchor>
                        <Text size="xs" c="dimmed">
                          {a.city}
                        </Text>
                      </Table.Td>
                      <Table.Td>{a.position}</Table.Td>
                      <Table.Td>{a.totalExperience}</Table.Td>
                      <Table.Td>
                        <Text size="sm">{when(a.createdAt)}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge color={s.color} variant="light">
                          {s.label}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Card>
      )}
      {apps && apps.length >= MAX_ROWS && (
        <Text size="xs" c="dimmed" mt="xs">
          Showing the latest {MAX_ROWS} applications.
        </Text>
      )}

      <Drawer opened={!!current} onClose={() => setOpenId(null)} position="right" size="lg" title={<Text fw={700}>{current?.fullName}</Text>}>
        {current && <Details key={current.id} app={current} staff={user?.email ?? ''} onDeleted={() => setOpenId(null)} />}
      </Drawer>
    </>
  );
}

function Details({ app, staff, onDeleted }: { app: Application; staff: string; onDeleted: () => void }) {
  const [notes, setNotes] = useState(app.notes ?? '');
  const [downloading, setDownloading] = useState(false);
  const stamp = { updatedAt: serverTimestamp(), updatedBy: staff };

  const setStatus = (status: string | null) =>
    status && updateDoc(doc(db, 'applications', app.id), { status, ...stamp }).catch(fail('update the status'));

  const saveNotes = () =>
    updateDoc(doc(db, 'applications', app.id), { notes: notes.trim(), ...stamp })
      .then(() => notifications.show({ color: 'green', message: 'Notes saved.' }))
      .catch(fail('save the notes'));

  // Fetched through the Storage SDK so the security rules apply (no public link is created)
  async function download() {
    setDownloading(true);
    try {
      const blob = await getBlob(ref(storage, app.resumePath));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = app.resumeName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (err) {
      fail('download the resume')(err);
    } finally {
      setDownloading(false);
    }
  }

  const confirmDelete = () =>
    modals.openConfirmModal({
      title: 'Delete this application?',
      children: (
        <Text size="sm">
          {app.fullName}’s application and resume will be removed permanently. Use this when the candidate asks for their data to be
          deleted, or when it no longer needs to be kept.
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: async () => {
        try {
          await deleteObject(ref(storage, app.resumePath)).catch((err) => {
            if (err?.code !== 'storage/object-not-found') throw err;
          });
          await deleteDoc(doc(db, 'applications', app.id));
          notifications.show({ color: 'green', message: 'Application deleted.' });
          onDeleted();
        } catch (err) {
          fail('delete the application')(err);
        }
      },
    });

  const rows: [string, string | undefined][] = [
    ['Position', app.position],
    ['Email', app.email],
    ['Mobile', app.phone],
    ['City', app.city],
    ['Qualification', app.qualification],
    ['Total experience', app.totalExperience],
    ['Relevant experience', app.relevantExperience],
    ['Current employer', app.employer],
    ['Notice period', app.noticePeriod],
    ['Received', when(app.createdAt)],
    ['Keep for future roles', app.retentionConsent ? 'Yes' : 'No'],
  ];

  return (
    <Stack>
      <Group grow align="flex-end">
        <Select
          label="Status"
          allowDeselect={false}
          data={STATUSES.map(({ value, label }) => ({ value, label }))}
          value={app.status}
          onChange={setStatus}
        />
        <Button onClick={download} loading={downloading}>
          Download resume
        </Button>
      </Group>

      <SimpleGrid cols={2} spacing="xs" verticalSpacing={6}>
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <Text size="xs" c="dimmed">
                {k}
              </Text>
              <Text size="sm" style={{ wordBreak: 'break-word' }}>
                {k === 'Email' ? <Anchor href={`mailto:${v}`}>{v}</Anchor> : k === 'Mobile' ? <Anchor href={`tel:${v}`}>{v}</Anchor> : v}
              </Text>
            </div>
          ))}
      </SimpleGrid>

      {app.message && (
        <div>
          <Text size="xs" c="dimmed">
            Additional information
          </Text>
          <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
            {app.message}
          </Text>
        </div>
      )}

      <Textarea
        label="HR notes"
        description="Only staff see these"
        maxLength={2000}
        autosize
        minRows={3}
        value={notes}
        onChange={(e) => setNotes(e.currentTarget.value)}
      />
      <Group justify="space-between">
        <Button variant="subtle" color="red" onClick={confirmDelete}>
          Delete application
        </Button>
        <Button variant="default" onClick={saveNotes} disabled={notes.trim() === (app.notes ?? '')}>
          Save notes
        </Button>
      </Group>
    </Stack>
  );
}

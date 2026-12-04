'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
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
import { useUnsavedGuard } from '../_components/draft';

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

// Unsaved edits per application; only fields that differ from what is stored
type Change = { status?: string; notes?: string };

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
  const [changes, setChanges] = useState<Record<string, Change>>({});
  const [saving, setSaving] = useState(false);
  // One “Save your changes?” at a time, even if Escape and a click both ask to close
  const asking = useRef(false);

  // The address follows the open application: ?id=… while one is open, nothing once it is closed,
  // so reloading the page does not reopen a closed one (and an open one can be shared)
  useEffect(() => {
    const url = new URL(window.location.href);
    if ((url.searchParams.get('id') ?? null) === openId) return;
    if (openId) url.searchParams.set('id', openId);
    else url.searchParams.delete('id');
    window.history.replaceState(window.history.state, '', url);
  }, [openId]);

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'applications'), orderBy('createdAt', 'desc'), limit(MAX_ROWS)),
        (snap) => setApps(snap.docs.map((d) => ({ ...(d.data() as Omit<Application, 'id'>), id: d.id }))),
        fail('load applications'),
      ),
    [],
  );

  // Edits for applications that still exist (one may be deleted meanwhile)
  const pending = useMemo(
    () => Object.fromEntries(Object.entries(changes).filter(([id]) => apps?.some((a) => a.id === id))),
    [changes, apps],
  );
  const dirty = Object.keys(pending).length > 0;
  // Leaving the page (menu link, reload) with an unsaved panel asks first
  useUnsavedGuard(dirty);

  // Keep only what differs from the stored application, so undoing an edit clears it
  const edit = (app: Application, patch: Change) =>
    setChanges((all) => {
      const next: Change = { ...all[app.id], ...patch };
      if (next.status === app.status) delete next.status;
      if (next.notes !== undefined && next.notes.trim() === (app.notes ?? '')) delete next.notes;
      const rest = { ...all };
      delete rest[app.id];
      return Object.keys(next).length ? { ...rest, [app.id]: next } : rest;
    });

  const forget = (id: string) =>
    setChanges((all) => {
      const rest = { ...all };
      delete rest[id];
      return rest;
    });

  // Writes one application's status and notes; true when saved (or nothing to save)
  async function save(id: string) {
    const c = pending[id];
    if (!c) return true;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'applications', id), {
        ...(c.status !== undefined && { status: c.status }),
        ...(c.notes !== undefined && { notes: c.notes.trim() }),
        updatedAt: serverTimestamp(),
        updatedBy: user?.email ?? '',
      });
      forget(id);
      notifications.show({ color: 'green', message: 'Application updated.' });
      return true;
    } catch (err) {
      fail('save the changes')(err);
      return false;
    } finally {
      setSaving(false);
    }
  }

  // Closing the panel with unsaved edits asks what to do with them
  function close() {
    const id = openId;
    if (!id || !pending[id]) return setOpenId(null);
    if (asking.current) return;
    asking.current = true;
    const modalId = modals.open({
      title: 'Save your changes?',
      onClose: () => {
        asking.current = false;
      },
      children: (
        <>
          <Text size="sm">You changed this application’s status or notes. They are not saved yet.</Text>
          <Group justify="flex-end" mt="lg" gap="xs">
            <Button variant="default" onClick={() => modals.close(modalId)}>
              Keep editing
            </Button>
            <Button
              variant="light"
              color="red"
              onClick={() => {
                modals.close(modalId);
                forget(id);
                setOpenId(null);
              }}
            >
              Discard
            </Button>
            <Button
              onClick={async () => {
                modals.close(modalId);
                if (await save(id)) setOpenId(null);
              }}
            >
              Save & close
            </Button>
          </Group>
        </>
      ),
    });
  }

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
      <div style={{ marginBottom: 'var(--mantine-spacing-lg)' }}>
        <Title order={1} size="h2">
          Applications
        </Title>
        <Text size="sm" c="dimmed">
          Resumes submitted from the Careers page. HR also gets each one by email. Open one to change its status or notes.
        </Text>
      </div>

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

      <Drawer opened={!!current} onClose={close} position="right" size="lg" title={<Text fw={700}>{current?.fullName}</Text>}>
        {current && (
          <Details
            key={current.id}
            app={current}
            change={pending[current.id]}
            onChange={(patch) => edit(current, patch)}
            saving={saving}
            onSave={() => void save(current.id)}
            onDiscard={() => forget(current.id)}
            onDeleted={() => {
              forget(current.id);
              setOpenId(null);
            }}
          />
        )}
      </Drawer>
    </>
  );
}

type DetailsProps = {
  app: Application;
  change?: Change;
  saving: boolean;
  onChange: (patch: Change) => void;
  onSave: () => void;
  onDiscard: () => void;
  onDeleted: () => void;
};

// Status and notes are a draft until saved, here for this application or at the top for all
function Details({ app, change, saving, onChange, onSave, onDiscard, onDeleted }: DetailsProps) {
  const [downloading, setDownloading] = useState(false);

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
          {app.fullName}’s application and resume will be removed permanently, along with any unsaved edits to it. Use this when the candidate asks for their data to be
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
          value={change?.status ?? app.status}
          onChange={(v) => v && onChange({ status: v })}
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
        value={change?.notes ?? app.notes ?? ''}
        onChange={(e) => onChange({ notes: e.currentTarget.value })}
      />
      <Group justify="space-between">
        <Button variant="subtle" color="red" onClick={confirmDelete} disabled={saving}>
          Delete application
        </Button>
        <Group gap="xs">
          {change && (
            <>
              <Text size="sm" c="orange.8" fw={500}>
                Unsaved changes
              </Text>
              <Button variant="default" onClick={onDiscard} disabled={saving}>
                Discard
              </Button>
            </>
          )}
          <Button onClick={onSave} loading={saving} disabled={!change}>
            Save changes
          </Button>
        </Group>
      </Group>
    </Stack>
  );
}

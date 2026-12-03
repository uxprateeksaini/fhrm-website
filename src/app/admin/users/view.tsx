'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  Center,
  CopyButton,
  Group,
  Loader,
  Menu,
  Modal,
  Radio,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { collection, limit, onSnapshot, orderBy, query, type Timestamp } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '@/lib/firebase-client';
import { ROLES, ROLE_LABEL, useAuth, type Role } from '../_components/auth';
import { PageHeader } from '../_components/page-header';
import { RolesGuide } from '../_components/role-access';

type Staff = { id: string; email: string; name?: string; role: Role; disabled?: boolean; createdAt?: Timestamp | null };
type Activity = { id: string; actor: string; action: string; details: Record<string, unknown>; at?: Timestamp | null };

const ROLE_HELP: Record<Role, string> = {
  admin: 'Everything: all website pages, applications, enquiries and managing users',
  hr: 'Careers (jobs), job applications and enquiries',
  editor: 'Website pages (Home, About, Leadership, People & Culture, Contact) and enquiries',
};


// What the functions return after creating a password link; emailed is false when the email didn't go out
type Invite = { passwordLink: string | null; emailed: boolean };

const createStaffUser = httpsCallable<{ email: string; name: string; role: Role }, { uid: string } & Invite>(
  functions,
  'createStaffUser',
);
const updateStaffUser = httpsCallable<{ uid: string; role?: Role; disabled?: boolean }, { ok: boolean }>(functions, 'updateStaffUser');
const resendStaffInvite = httpsCallable<{ uid: string }, Invite>(functions, 'resendStaffInvite');

// Callable errors carry the message written in the function (e.g. "There is already an account…")
const fail = (what: string) => (err: unknown) => {
  console.error(err);
  const msg = (err as { message?: string })?.message;
  notifications.show({ color: 'red', title: `Could not ${what}`, message: msg && !/^internal$/i.test(msg) ? msg : 'Please try again.' });
};

const when = (t?: Timestamp | null) =>
  t ? t.toDate().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '–';

export default function UsersPage() {
  const { user } = useAuth();
  const [staff, setStaff] = useState<Staff[] | null>(null);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [adding, setAdding] = useState(false);
  const [link, setLink] = useState<{ email: string; url: string | null; emailed: boolean } | null>(null);

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'users'),
        (snap) =>
          setStaff(
            snap.docs
              .map((d) => ({ ...(d.data() as Omit<Staff, 'id'>), id: d.id }))
              .sort((a, b) => Number(!!a.disabled) - Number(!!b.disabled) || a.email.localeCompare(b.email)),
          ),
        fail('load users'),
      ),
    [],
  );
  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'activity'), orderBy('at', 'desc'), limit(15)),
        (snap) => setActivity(snap.docs.map((d) => ({ ...(d.data() as Omit<Activity, 'id'>), id: d.id }))),
        () => setActivity([]),
      ),
    [],
  );

  const emailOf = useMemo(() => Object.fromEntries((staff ?? []).map((s) => [s.id, s.email])), [staff]);

  // Role and enable/disable changes wait as a draft until “Save changes”, like the website pages
  type Change = { role?: Role; disabled?: boolean };
  const [changes, setChanges] = useState<Record<string, Change>>({});
  const [saving, setSaving] = useState(false);

  const draftOf = (s: Staff) => ({ role: changes[s.id]?.role ?? s.role, disabled: changes[s.id]?.disabled ?? !!s.disabled });
  // Keep only fields that differ from what is saved, so undoing a change by hand clears it
  const change = (s: Staff, patch: Change) =>
    setChanges((cur) => {
      const next: Change = { ...cur[s.id], ...patch };
      if (next.role === s.role) delete next.role;
      if (next.disabled === !!s.disabled) delete next.disabled;
      const rest = Object.fromEntries(Object.entries(cur).filter(([id]) => id !== s.id));
      return Object.keys(next).length ? { ...rest, [s.id]: next } : rest;
    });
  // Drop changes for accounts that are gone, or already match (e.g. changed elsewhere)
  const pending = Object.entries(changes).filter(([id]) => staff?.some((s) => s.id === id));
  const dirty = pending.length > 0;

  async function save() {
    setSaving(true);
    const done: string[] = [];
    try {
      for (const [uid, c] of pending) {
        await updateStaffUser({ uid, ...c });
        done.push(uid);
      }
      notifications.show({
        color: 'green',
        title: 'Changes saved',
        message: 'Anyone whose role changed will need to sign in again; disabled accounts are signed out.',
      });
    } catch (err) {
      fail('save the changes')(err);
    } finally {
      setChanges((cur) => Object.fromEntries(Object.entries(cur).filter(([id]) => !done.includes(id))));
      setSaving(false);
    }
  }

  const resend = (s: Staff) =>
    resendStaffInvite({ uid: s.id })
      .then(({ data }) => setLink({ email: s.email, url: data.passwordLink, emailed: data.emailed }))
      .catch(fail('send the link'));

  return (
    <>
      <PageHeader
        title="Users"
        description="Staff who can sign in to this admin panel, and what each one can do."
        dirty={dirty}
        saving={saving}
        onSave={save}
        onDiscard={() => setChanges({})}
      >
        <Button variant="light" onClick={() => setAdding(true)}>
          Add user
        </Button>
      </PageHeader>

      {!staff ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : (
        <Card withBorder p={0}>
          <Table.ScrollContainer minWidth={640}>
            <Table verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>User</Table.Th>
                  <Table.Th w={290}>Role</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {staff.map((s) => {
                  const me = s.id === user?.uid;
                  const d = draftOf(s);
                  const changed = !!changes[s.id];
                  return (
                    <Table.Tr key={s.id} opacity={d.disabled ? 0.6 : 1}>
                      <Table.Td>
                        <Group gap={6} wrap="nowrap">
                          <Text fw={600}>{s.name || s.email}</Text>
                          {me && (
                            <Badge size="xs" variant="outline">
                              You
                            </Badge>
                          )}
                          {changed && (
                            <Text span size="xs" c="orange.8">
                              (changed)
                            </Text>
                          )}
                        </Group>
                        {s.name && (
                          <Text size="xs" c="dimmed">
                            {s.email}
                          </Text>
                        )}
                      </Table.Td>
                      <Table.Td>
                        <Radio.Group value={d.role} onChange={(v) => change(s, { role: v as Role })}>
                          <Group gap="md" wrap="nowrap" role="radiogroup" aria-label={`Role for ${s.email}`}>
                            {ROLES.map((r) => (
                              <Radio key={r} size="xs" value={r} label={ROLE_LABEL[r]} disabled={me || d.disabled} />
                            ))}
                          </Group>
                        </Radio.Group>
                      </Table.Td>
                      <Table.Td>
                        <Badge color={d.disabled ? 'gray' : 'green'} variant="light">
                          {d.disabled ? 'Disabled' : 'Active'}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        {!me && (
                          <Group justify="flex-end">
                            <Menu position="bottom-end" withinPortal>
                              <Menu.Target>
                                <Button size="xs" variant="default">
                                  Manage
                                </Button>
                              </Menu.Target>
                              <Menu.Dropdown>
                                {!s.disabled && <Menu.Item onClick={() => resend(s)}>Send a new password link</Menu.Item>}
                                <Menu.Item color={d.disabled ? undefined : 'red'} onClick={() => change(s, { disabled: !d.disabled })}>
                                  {d.disabled ? 'Enable account' : 'Disable account'}
                                </Menu.Item>
                              </Menu.Dropdown>
                            </Menu>
                          </Group>
                        )}
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Card>
      )}

      <RolesGuide />

      <Title order={2} size="h4" mt="xl" mb="sm">
        Recent changes
      </Title>
      <Card withBorder>
        {!activity.length ? (
          <Text size="sm" c="dimmed">
            Nothing yet.
          </Text>
        ) : (
          <Stack gap={6}>
            {activity.map((a) => (
              <Text key={a.id} size="sm">
                <Text span c="dimmed">
                  {when(a.at)}
                </Text>{' '}
                · {emailOf[a.actor] ?? 'An admin'} {describe(a, emailOf)}
              </Text>
            ))}
          </Stack>
        )}
      </Card>

      <AddUser
        opened={adding}
        onClose={() => setAdding(false)}
        onCreated={(email, invite) => {
          setAdding(false);
          setLink({ email, url: invite.passwordLink, emailed: invite.emailed });
        }}
      />

      <Modal
        opened={!!link}
        onClose={() => setLink(null)}
        title={<Text fw={700}>{link?.emailed ? 'Password link sent' : 'The email could not be sent'}</Text>}
      >
        {link && (
          <Stack>
            <Text size="sm">
              {link.emailed ? (
                <>
                  We have emailed <b>{link.email}</b> a link to set their password. If the email does not arrive, copy the link below
                  and send it to them yourself.
                </>
              ) : link.url ? (
                <>
                  The account for <b>{link.email}</b> is ready, but the email did not go out. Copy the link below and send it to them
                  yourself.
                </>
              ) : (
                <>
                  The account for <b>{link.email}</b> is ready, but the password link could not be created. Try again later with Manage →
                  Send a new password link.
                </>
              )}{' '}
              Do not share the link with anyone else.
            </Text>
            <Group>
              {link.url && (
                <CopyButton value={link.url}>
                  {({ copied, copy }) => (
                    <Button variant="light" onClick={copy}>
                      {copied ? 'Copied' : 'Copy link'}
                    </Button>
                  )}
                </CopyButton>
              )}
              <Button variant="default" onClick={() => setLink(null)}>
                Done
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>
    </>
  );
}

function describe(a: Activity, emailOf: Record<string, string>) {
  const d = a.details ?? {};
  const who = (d.email as string) || emailOf[d.uid as string] || 'a user';
  if (a.action === 'user.create') return `added ${who} as ${ROLE_LABEL[d.role as Role] ?? d.role}`;
  if (a.action === 'user.invite') return `sent a new password link to ${who}`;
  if (a.action === 'user.update') {
    const parts = [];
    if (d.role) parts.push(`changed ${who}'s role to ${ROLE_LABEL[d.role as Role] ?? d.role}`);
    if (d.disabled === true) parts.push(`disabled ${who}`);
    if (d.disabled === false) parts.push(`enabled ${who}`);
    if (d.name !== undefined) parts.push(`renamed ${who}`);
    return parts.join(', ') || `updated ${who}`;
  }
  return a.action;
}

function AddUser({ opened, onClose, onCreated }: { opened: boolean; onClose: () => void; onCreated: (email: string, invite: Invite) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('hr');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const { data } = await createStaffUser({ email: email.trim(), name: name.trim(), role });
      onCreated(email.trim().toLowerCase(), data);
      setName('');
      setEmail('');
      setRole('hr');
    } catch (err) {
      console.error(err);
      const msg = (err as { message?: string })?.message;
      setError(msg && !/^internal$/i.test(msg) ? msg : 'Could not add the user. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal opened={opened} onClose={onClose} title={<Text fw={700}>Add user</Text>}>
      <form onSubmit={submit}>
        <Stack>
          <TextInput label="Name" value={name} onChange={(e) => setName(e.currentTarget.value)} maxLength={100} />
          <TextInput label="Work email" type="email" required maxLength={100} value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
          <Radio.Group label="Role" value={role} onChange={(v) => setRole(v as Role)}>
            <Stack gap="xs" mt={6}>
              {ROLES.map((r) => (
                <Radio key={r} value={r} label={ROLE_LABEL[r]} description={ROLE_HELP[r]} />
              ))}
            </Stack>
          </Radio.Group>
          {error && (
            <Alert color="red" variant="light">
              {error}
            </Alert>
          )}
          <Text size="xs" c="dimmed">
            They will get an email with a link to set their own password.
          </Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              Add user
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

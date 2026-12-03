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
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { collection, limit, onSnapshot, orderBy, query, type Timestamp } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '@/lib/firebase-client';
import { ROLES, ROLE_LABEL, useAuth, type Role } from '../_components/auth';

type Staff = { id: string; email: string; name?: string; role: Role; disabled?: boolean; createdAt?: Timestamp | null };
type Activity = { id: string; actor: string; action: string; details: Record<string, unknown>; at?: Timestamp | null };

const ROLE_HELP: Record<Role, string> = {
  admin: 'Everything, including managing users',
  hr: 'Jobs, applications and enquiries',
  editor: 'Site settings, website content and enquiries',
};
const roleOptions = ROLES.map((r) => ({ value: r, label: `${ROLE_LABEL[r]} – ${ROLE_HELP[r]}` }));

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

  const changeRole = (s: Staff, role: Role) =>
    updateStaffUser({ uid: s.id, role })
      .then(() => notifications.show({ color: 'green', message: `${s.email} is now ${ROLE_LABEL[role]}. They will need to sign in again.` }))
      .catch(fail('change the role'));

  const toggleDisabled = (s: Staff) =>
    modals.openConfirmModal({
      title: s.disabled ? 'Enable this account?' : 'Disable this account?',
      children: (
        <Text size="sm">
          {s.disabled
            ? `${s.email} will be able to sign in again with their ${ROLE_LABEL[s.role]} access.`
            : `${s.email} will be signed out and lose access straight away. You can enable the account again later.`}
        </Text>
      ),
      labels: { confirm: s.disabled ? 'Enable' : 'Disable', cancel: 'Cancel' },
      confirmProps: { color: s.disabled ? 'navy' : 'red' },
      onConfirm: () =>
        updateStaffUser({ uid: s.id, disabled: !s.disabled })
          .then(() => notifications.show({ color: 'green', message: s.disabled ? 'Account enabled.' : 'Account disabled.' }))
          .catch(fail('update the account')),
    });

  const resend = (s: Staff) =>
    resendStaffInvite({ uid: s.id })
      .then(({ data }) => setLink({ email: s.email, url: data.passwordLink, emailed: data.emailed }))
      .catch(fail('send the link'));

  return (
    <>
      <Group justify="space-between" mb="lg">
        <div>
          <Title order={1} size="h2">
            Users
          </Title>
          <Text size="sm" c="dimmed">
            Staff who can sign in to this admin panel, and what each one can do.
          </Text>
        </div>
        <Button onClick={() => setAdding(true)}>Add user</Button>
      </Group>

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
                  <Table.Th w={180}>Role</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {staff.map((s) => {
                  const me = s.id === user?.uid;
                  return (
                    <Table.Tr key={s.id} opacity={s.disabled ? 0.6 : 1}>
                      <Table.Td>
                        <Group gap={6} wrap="nowrap">
                          <Text fw={600}>{s.name || s.email}</Text>
                          {me && (
                            <Badge size="xs" variant="outline">
                              You
                            </Badge>
                          )}
                        </Group>
                        {s.name && (
                          <Text size="xs" c="dimmed">
                            {s.email}
                          </Text>
                        )}
                      </Table.Td>
                      <Table.Td>
                        <Select
                          size="xs"
                          aria-label={`Role for ${s.email}`}
                          allowDeselect={false}
                          disabled={me || s.disabled}
                          data={ROLES.map((r) => ({ value: r, label: ROLE_LABEL[r] }))}
                          value={s.role}
                          onChange={(v) => v && v !== s.role && changeRole(s, v as Role)}
                        />
                      </Table.Td>
                      <Table.Td>
                        <Badge color={s.disabled ? 'gray' : 'green'} variant="light">
                          {s.disabled ? 'Disabled' : 'Active'}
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
                                <Menu.Item color={s.disabled ? undefined : 'red'} onClick={() => toggleDisabled(s)}>
                                  {s.disabled ? 'Enable account' : 'Disable account'}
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
          <TextInput label="Work email" type="email" required value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
          <Select label="Role" allowDeselect={false} data={roleOptions} value={role} onChange={(v) => v && setRole(v as Role)} />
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

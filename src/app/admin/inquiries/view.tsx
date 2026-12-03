'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Accordion,
  ActionIcon,
  Alert,
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Group,
  Loader,
  Modal,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, updateDoc, type Timestamp } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '@/lib/firebase-client';
import { useAuth } from '../_components/auth';

type Status = 'new' | 'done' | 'replied';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  topic?: string;
  message: string;
  status: Status;
  createdAt?: Timestamp | null;
  reply?: { subject: string; message: string; by: string; byEmail?: string; at?: Timestamp | null };
};

type Draft = { subject: string; message: string };

const replyToInquiry = httpsCallable<{ id: string } & Draft, { ok: boolean }>(functions, 'replyToInquiry');

const when = (t?: Timestamp | null) =>
  t ? t.toDate().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '–';

const fail = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: 'You may not have permission, or the connection failed.' });
};

const GREETING_END = 'Thank you for contacting Fidelity Healthcare Receivables Management.\n\n';

// A ready-to-edit reply: greeting, an empty line for the answer, and a sign-off
function starterDraft(q: Inquiry): Draft {
  const first = q.name.trim().split(/\s+/)[0] || q.name;
  return {
    subject: `Re: Your enquiry to FHRM${q.topic ? ` – ${q.topic}` : ''}`,
    message: `Dear ${first},\n\n${GREETING_END}\n\nKind regards,\nFHRM Team`,
  };
}

const without = <T,>(map: Record<string, T>, key: string) => Object.fromEntries(Object.entries(map).filter(([k]) => k !== key));

const STATUS_BADGE: Record<Status, { label: string; color: string } | null> = {
  new: { label: 'Unread', color: 'blue' },
  done: null,
  replied: { label: 'Replied', color: 'green' },
};

export default function InquiriesPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Inquiry[] | null>(null);
  const [filter, setFilter] = useState<Status | 'all'>('new');
  const [replying, setReplying] = useState<Inquiry | null>(null);
  // Unsent replies, kept per enquiry while the page is open, so closing the window loses nothing
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(300)),
        (snap) => setItems(snap.docs.map((d) => ({ ...(d.data() as Omit<Inquiry, 'id'>), id: d.id }))),
        fail('load enquiries'),
      ),
    [],
  );

  const setStatus = (q: Inquiry, status: 'new' | 'done') =>
    updateDoc(doc(db, 'inquiries', q.id), { status, updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' }).catch(
      fail('update the enquiry'),
    );

  const confirmDelete = (q: Inquiry) =>
    modals.openConfirmModal({
      title: 'Delete this enquiry?',
      children: <Text size="sm">The message from {q.name} will be removed permanently.</Text>,
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => deleteDoc(doc(db, 'inquiries', q.id)).catch(fail('delete the enquiry')),
    });

  const count = (s: Status) => (items ?? []).filter((q) => q.status === s).length;
  const shown = (items ?? []).filter((q) => filter === 'all' || q.status === filter);
  const EMPTY: Record<typeof filter, string> = {
    new: 'No unread enquiries. You are all caught up.',
    done: 'No read enquiries waiting for a reply.',
    replied: 'No replied enquiries yet.',
    all: 'No enquiries yet.',
  };

  return (
    <>
      <Group justify="space-between" mb="lg" align="flex-end">
        <div>
          <Title order={1} size="h2">
            Enquiries
          </Title>
          <Text size="sm" c="dimmed" maw={560}>
            Messages from the Contact page, also emailed to the corporate inbox. Reply by email from here; once the email is sent the
            enquiry moves to Replied.
          </Text>
        </div>
        <SegmentedControl
          value={filter}
          onChange={(v) => setFilter(v as typeof filter)}
          data={[
            { value: 'new', label: `Unread (${count('new')})` },
            { value: 'done', label: `Read (${count('done')})` },
            { value: 'replied', label: 'Replied' },
            { value: 'all', label: 'All' },
          ]}
        />
      </Group>

      {!items ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : !shown.length ? (
        <Card withBorder>
          <Text c="dimmed">{EMPTY[filter]}</Text>
        </Card>
      ) : (
        <Card withBorder p={0}>
          <Accordion chevronPosition="left">
            {shown.map((q) => {
              const badge = STATUS_BADGE[q.status];
              return (
                <Accordion.Item key={q.id} value={q.id}>
                  <Accordion.Control>
                    <Group justify="space-between" wrap="nowrap" pr="sm">
                      <div>
                        <Text fw={q.status === 'new' ? 700 : 600}>
                          {q.name}
                          {q.company && (
                            <Text span c="dimmed" fw={400}>
                              {' '}
                              · {q.company}
                            </Text>
                          )}
                        </Text>
                        <Text size="sm" c="dimmed" lineClamp={1}>
                          {q.topic ? `${q.topic} – ` : ''}
                          {q.message}
                        </Text>
                      </div>
                      <Group gap="xs" wrap="nowrap" style={{ flexShrink: 0 }}>
                        <Text size="xs" c="dimmed" visibleFrom="sm">
                          {when(q.createdAt)}
                        </Text>
                        {drafts[q.id] && q.status !== 'replied' && (
                          <Badge variant="outline" color="orange">
                            Draft
                          </Badge>
                        )}
                        {badge && (
                          <Badge variant="light" color={badge.color}>
                            {badge.label}
                          </Badge>
                        )}
                      </Group>
                    </Group>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Stack gap="sm">
                      <Text size="xs" c="dimmed">
                        Received {when(q.createdAt)}
                      </Text>
                      {q.topic && (
                        <Text size="sm">
                          <Text span c="dimmed">
                            Topic:
                          </Text>{' '}
                          {q.topic}
                        </Text>
                      )}
                      <Text size="sm">
                        <Anchor href={`mailto:${q.email}`}>{q.email}</Anchor>
                        {q.phone && (
                          <>
                            {' · '}
                            <Anchor href={`tel:${q.phone}`}>{q.phone}</Anchor>
                          </>
                        )}
                      </Text>
                      <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
                        {q.message}
                      </Text>

                      {q.status === 'replied' && q.reply && <SentReply reply={q.reply} />}

                      <Group justify="space-between" mt={4}>
                        {q.status === 'replied' ? (
                          <Text size="xs" c="dimmed">
                            Replied enquiries stay in Replied.
                          </Text>
                        ) : (
                          <Group gap="xs">
                            <Button size="xs" onClick={() => setReplying(q)}>
                              {drafts[q.id] ? 'Continue reply' : 'Reply by email'}
                            </Button>
                            <Button size="xs" variant="default" onClick={() => setStatus(q, q.status === 'new' ? 'done' : 'new')}>
                              {q.status === 'new' ? 'Mark as read' : 'Mark as unread'}
                            </Button>
                          </Group>
                        )}
                        <ActionIcon variant="subtle" color="red" aria-label={`Delete the enquiry from ${q.name}`} onClick={() => confirmDelete(q)}>
                          ✕
                        </ActionIcon>
                      </Group>
                    </Stack>
                  </Accordion.Panel>
                </Accordion.Item>
              );
            })}
          </Accordion>
        </Card>
      )}

      <ReplyModal
        key={replying?.id ?? 'none'}
        inquiry={replying}
        draft={replying ? (drafts[replying.id] ?? starterDraft(replying)) : null}
        onChange={(d) => replying && setDrafts((all) => ({ ...all, [replying.id]: d }))}
        onClose={() => setReplying(null)}
        onSent={(q) => {
          setDrafts((all) => without(all, q.id));
          setReplying(null);
          notifications.show({ color: 'green', title: 'Reply sent', message: `Emailed to ${q.email}. The enquiry is now in Replied.` });
        }}
        onDiscard={(q) => {
          setDrafts((all) => without(all, q.id));
          setReplying(null);
        }}
      />
    </>
  );
}

function SentReply({ reply }: { reply: NonNullable<Inquiry['reply']> }) {
  return (
    <Box p="sm" bg="green.0" style={{ borderRadius: 8, borderLeft: '3px solid var(--mantine-color-green-6)' }}>
      <Text size="xs" c="green.9" fw={600} mb={4}>
        ✓ Replied by {reply.by || 'staff'} · {when(reply.at)}
      </Text>
      <Text size="sm" fw={600}>
        {reply.subject}
      </Text>
      <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
        {reply.message}
      </Text>
    </Box>
  );
}

type ModalProps = {
  inquiry: Inquiry | null;
  draft: Draft | null;
  onChange: (d: Draft) => void;
  onClose: () => void;
  onSent: (q: Inquiry) => void;
  onDiscard: (q: Inquiry) => void;
};

function ReplyModal({ inquiry: q, draft, onChange, onClose, onSent, onDiscard }: ModalProps) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const body = useRef<HTMLTextAreaElement>(null);
  const mobile = useMediaQuery('(max-width: 48em)');
  const id = q?.id;

  // Start typing in the empty line after the greeting
  useEffect(() => {
    if (!id) return;
    const t = window.setTimeout(() => {
      const el = body.current;
      if (!el) return;
      const at = el.value.indexOf(GREETING_END);
      const pos = at >= 0 ? at + GREETING_END.length : el.value.length;
      el.focus();
      el.setSelectionRange(pos, pos);
    }, 150);
    return () => window.clearTimeout(t);
  }, [id]);

  if (!q || !draft) return <Modal opened={false} onClose={onClose} />;

  const empty = !draft.subject.trim() || draft.message.trim() === starterDraft(q).message.trim() || !draft.message.trim();

  async function send() {
    if (!q || !draft) return;
    setSending(true);
    setError('');
    try {
      await replyToInquiry({ id: q.id, subject: draft.subject, message: draft.message });
      onSent(q);
    } catch (err) {
      console.error(err);
      const msg = (err as { message?: string })?.message;
      setError(msg && !/^internal$/i.test(msg) ? msg : 'The email could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  }

  const discard = () =>
    modals.openConfirmModal({
      title: 'Discard this reply?',
      children: <Text size="sm">The text you wrote will be deleted. Nothing has been sent.</Text>,
      labels: { confirm: 'Discard', cancel: 'Keep writing' },
      confirmProps: { color: 'red' },
      onConfirm: () => onDiscard(q),
    });

  return (
    <Modal
      opened
      onClose={sending ? () => {} : onClose}
      size="lg"
      fullScreen={mobile}
      closeOnClickOutside={false}
      title={<Text fw={700}>Reply to {q.name}</Text>}
    >
      <Stack gap="sm">
        <Text size="sm">
          <Text span c="dimmed">
            To:
          </Text>{' '}
          {q.name} &lt;{q.email}&gt;
        </Text>
        <TextInput
          label="Subject"
          required
          maxLength={200}
          value={draft.subject}
          onChange={(e) => onChange({ ...draft, subject: e.currentTarget.value })}
          disabled={sending}
        />
        <Textarea
          ref={body}
          label="Message"
          required
          autosize
          minRows={8}
          maxRows={18}
          maxLength={5000}
          value={draft.message}
          onChange={(e) => onChange({ ...draft, message: e.currentTarget.value })}
          disabled={sending}
        />

        <Box p="sm" bg="gray.0" style={{ borderRadius: 8 }}>
          <Text size="xs" c="dimmed" mb={4}>
            Their message ({when(q.createdAt)}) – included below your reply in the email
          </Text>
          <Text size="xs" c="dimmed" lineClamp={5} style={{ whiteSpace: 'pre-wrap' }}>
            {q.message}
          </Text>
        </Box>

        <Text size="xs" c="dimmed">
          If they answer, their email goes to the corporate inbox. After sending, this enquiry is marked Replied and cannot be changed back.
        </Text>

        {error && (
          <Alert color="red" variant="light" title="Not sent">
            {error}
          </Alert>
        )}

        <Group justify="space-between" mt="xs">
          <Button variant="subtle" color="red" onClick={discard} disabled={sending}>
            Discard
          </Button>
          <Group gap="xs">
            <Button variant="default" onClick={onClose} disabled={sending}>
              Save draft & close
            </Button>
            <Button onClick={send} loading={sending} disabled={empty}>
              Send email
            </Button>
          </Group>
        </Group>
      </Stack>
    </Modal>
  );
}

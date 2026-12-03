'use client';

import { useEffect, useState } from 'react';
import { Accordion, ActionIcon, Anchor, Badge, Button, Card, Center, Group, Loader, SegmentedControl, Stack, Text, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, updateDoc, type Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { useAuth } from '../_components/auth';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  topic?: string;
  message: string;
  status: 'new' | 'done';
  createdAt?: Timestamp | null;
};

const when = (t?: Timestamp | null) =>
  t ? t.toDate().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '–';

const fail = (what: string) => (err: unknown) => {
  console.error(err);
  notifications.show({ color: 'red', title: `Could not ${what}`, message: 'You may not have permission, or the connection failed.' });
};

export default function InquiriesPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Inquiry[] | null>(null);
  const [filter, setFilter] = useState('new');

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(300)),
        (snap) => setItems(snap.docs.map((d) => ({ ...(d.data() as Omit<Inquiry, 'id'>), id: d.id }))),
        fail('load enquiries'),
      ),
    [],
  );

  const setStatus = (q: Inquiry, status: Inquiry['status']) =>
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

  const shown = (items ?? []).filter((q) => filter === 'all' || q.status === filter);
  const newCount = (items ?? []).filter((q) => q.status === 'new').length;

  return (
    <>
      <Group justify="space-between" mb="lg" align="flex-end">
        <div>
          <Title order={1} size="h2">
            Enquiries
          </Title>
          <Text size="sm" c="dimmed">
            Messages from the Contact page. Each one is also emailed to the corporate inbox.
          </Text>
        </div>
        <SegmentedControl
          value={filter}
          onChange={setFilter}
          data={[
            { value: 'new', label: `New (${newCount})` },
            { value: 'done', label: 'Handled' },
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
          <Text c="dimmed">{filter === 'new' ? 'No new enquiries.' : 'Nothing here.'}</Text>
        </Card>
      ) : (
        <Card withBorder p={0}>
          <Accordion chevronPosition="left">
            {shown.map((q) => (
              <Accordion.Item key={q.id} value={q.id}>
                <Accordion.Control>
                  <Group justify="space-between" wrap="nowrap" pr="sm">
                    <div>
                      <Text fw={600}>
                        {q.name}
                        {q.company && (
                          <Text span c="dimmed" fw={400}>
                            {' '}
                            · {q.company}
                          </Text>
                        )}
                      </Text>
                      <Text size="sm" c="dimmed" lineClamp={1}>
                        {q.message}
                      </Text>
                    </div>
                    <Group gap="xs" wrap="nowrap" style={{ flexShrink: 0 }}>
                      <Text size="xs" c="dimmed" visibleFrom="sm">
                        {when(q.createdAt)}
                      </Text>
                      {q.status === 'new' && (
                        <Badge variant="light" color="blue" style={{ flexShrink: 0 }}>
                          New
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
                    <Group justify="space-between">
                      <Button size="xs" variant="light" onClick={() => setStatus(q, q.status === 'new' ? 'done' : 'new')}>
                        {q.status === 'new' ? 'Mark as handled' : 'Mark as new'}
                      </Button>
                      <ActionIcon variant="subtle" color="red" aria-label={`Delete the enquiry from ${q.name}`} onClick={() => confirmDelete(q)}>
                        ✕
                      </ActionIcon>
                    </Group>
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Card>
      )}
    </>
  );
}

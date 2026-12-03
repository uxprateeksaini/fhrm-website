'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, Card, Group, SimpleGrid, Text, Title } from '@mantine/core';
import { collection, getCountFromServer, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { ACCESS, can, useAuth } from './_components/auth';
import { MyAccess } from './_components/role-access';

type Tile = {
  section: keyof typeof ACCESS;
  caption: string;
  href: string;
  action: string;
  // what to count (omit for a plain link tile)
  count?: { collection: string; field: string; value: unknown };
  title?: string;
};

const TILES: Tile[] = [
  {
    section: 'applications',
    caption: 'New job applications',
    href: '/admin/applications',
    action: 'Review applications',
    count: { collection: 'applications', field: 'status', value: 'new' },
  },
  {
    section: 'inquiries',
    caption: 'Unread enquiries from the Contact page',
    href: '/admin/inquiries',
    action: 'Read enquiries',
    count: { collection: 'inquiries', field: 'status', value: 'new' },
  },
  {
    section: 'jobs',
    caption: 'Open roles on the Careers page',
    href: '/admin/careers',
    action: 'Manage jobs',
    count: { collection: 'jobs', field: 'isOpen', value: true },
  },
  { section: 'settings', caption: 'Home page figures, contact details and offices', title: 'Website pages', href: '/admin/home', action: 'Edit pages' },
];

function CountTile({ tile }: { tile: Tile }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const c = tile.count;
    if (!c) return;
    getCountFromServer(query(collection(db, c.collection), where(c.field, '==', c.value)))
      .then((s) => setN(s.data().count))
      .catch(() => setN(null));
  }, [tile]);

  return (
    <Card withBorder padding="lg">
      <Text size="sm" c="dimmed">
        {tile.caption}
      </Text>
      <Text size="xl" fw={700} my="xs">
        {tile.count ? (n ?? '–') : tile.title}
      </Text>
      <Group>
        <Button component={Link} href={tile.href} variant="light" size="xs">
          {tile.action}
        </Button>
      </Group>
    </Card>
  );
}

export default function Dashboard() {
  const { role } = useAuth();
  return (
    <>
      <Title order={1} size="h2" mb="lg">
        Dashboard
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        {TILES.filter((t) => can(role, t.section)).map((t) => (
          <CountTile key={t.href} tile={t} />
        ))}
      </SimpleGrid>
      <Text size="sm" c="dimmed" mt="xl">
        Edits on a page are kept as a draft until you click “Save changes”; the website updates about a minute later.
      </Text>
      {role && <MyAccess role={role} />}
    </>
  );
}

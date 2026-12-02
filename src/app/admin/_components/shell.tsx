'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppShell, Badge, Burger, Button, Center, Group, Loader, NavLink, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ACCESS, ROLE_LABEL, can, useAuth } from './auth';
import { LoginScreen } from './login';

const NAV: { href: string; label: string; section: keyof typeof ACCESS }[] = [
  { href: '/admin', label: 'Dashboard', section: 'dashboard' },
  { href: '/admin/applications', label: 'Applications', section: 'applications' },
  { href: '/admin/jobs', label: 'Jobs', section: 'jobs' },
  { href: '/admin/inquiries', label: 'Enquiries', section: 'inquiries' },
  { href: '/admin/leaders', label: 'Leadership', section: 'leaders' },
  { href: '/admin/gallery', label: 'Photo galleries', section: 'gallery' },
  { href: '/admin/milestones', label: 'Milestones', section: 'milestones' },
  { href: '/admin/settings', label: 'Site settings', section: 'settings' },
  { href: '/admin/users', label: 'Users', section: 'users' },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const { user, role, loading, signOut } = useAuth();
  const [opened, { toggle, close }] = useDisclosure();
  const path = usePathname();

  if (loading) {
    return (
      <Center mih="100vh">
        <Loader />
      </Center>
    );
  }
  if (!user) return <LoginScreen />;
  if (!role) {
    // Signed in, but no staff role on the account
    return (
      <Center mih="100vh" p="md">
        <Stack align="center" maw={420} ta="center">
          <Title order={2} size="h3">
            No access
          </Title>
          <Text c="dimmed">{user.email} is not set up as FHRM staff. Ask an admin to give your account a role, then sign in again.</Text>
          <Button variant="default" onClick={signOut}>
            Sign out
          </Button>
        </Stack>
      </Center>
    );
  }

  const current = NAV.filter((n) => path === n.href || path.startsWith(n.href + '/')).pop();
  const allowed = !current || can(role, current.section);

  return (
    <AppShell header={{ height: 60 }} navbar={{ width: 240, breakpoint: 'sm', collapsed: { mobile: !opened } }} padding="lg">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Toggle navigation" />
            <img src="/images/logo.svg" alt="FHRM" width={100} height={26} />
            <Text fw={600} visibleFrom="xs">
              Admin
            </Text>
          </Group>
          <Group gap="sm">
            <Text size="sm" c="dimmed" visibleFrom="sm">
              {user.email}
            </Text>
            <Badge variant="light">{ROLE_LABEL[role]}</Badge>
            <Button variant="default" size="xs" onClick={signOut}>
              Sign out
            </Button>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="sm">
        {NAV.filter((n) => can(role, n.section)).map((n) => (
          <NavLink key={n.href} component={Link} href={n.href} label={n.label} active={current?.href === n.href} onClick={close} />
        ))}
        <NavLink component="a" href="/" target="_blank" label="View website ↗" mt="auto" />
      </AppShell.Navbar>

      <AppShell.Main bg="gray.0">
        {allowed ? children : <Text c="dimmed">Your role ({ROLE_LABEL[role]}) does not have access to this section.</Text>}
      </AppShell.Main>
    </AppShell>
  );
}

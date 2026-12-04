'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AppShell, Badge, Burger, Button, Center, Group, Loader, NavLink, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ACCESS, ROLE_LABEL, can, useAuth } from './auth';
import { LoginScreen } from './login';
import { leavePage } from './draft';

type NavItem = { href: string; label: string; section: keyof typeof ACCESS };

// Content is edited page by page, named like the pages of the website
const NAV_GROUPS: { title?: string; items: NavItem[] }[] = [
  { items: [{ href: '/admin', label: 'Dashboard', section: 'dashboard' }] },
  {
    title: 'Website pages',
    items: [
      { href: '/admin/home', label: 'Home', section: 'settings' },
      { href: '/admin/about', label: 'About', section: 'milestones' },
      { href: '/admin/leadership', label: 'Leadership', section: 'leaders' },
      { href: '/admin/people-culture', label: 'People & Culture', section: 'gallery' },
      { href: '/admin/careers', label: 'Careers', section: 'jobs' },
      { href: '/admin/contact', label: 'Contact', section: 'settings' },
    ],
  },
  {
    title: 'Inbox',
    items: [
      { href: '/admin/applications', label: 'Applications', section: 'applications' },
      { href: '/admin/inquiries', label: 'Enquiries', section: 'inquiries' },
    ],
  },
  { title: 'Team', items: [{ href: '/admin/users', label: 'Users', section: 'users' }] },
];
const NAV = NAV_GROUPS.flatMap((g) => g.items);

export function AdminShell({ children }: { children: ReactNode }) {
  const { user, role, loading, signOut } = useAuth();
  const [opened, { toggle, close }] = useDisclosure();
  const path = usePathname();
  const router = useRouter();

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
            <Button variant="default" size="xs" onClick={() => leavePage(signOut)}>
              Sign out
            </Button>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="sm">
        {NAV_GROUPS.map((g, gi) => {
          const items = g.items.filter((n) => can(role, n.section));
          if (!items.length) return null;
          return (
            <Stack key={gi} gap={0} mb="xs">
              {g.title && (
                <Text size="xs" fw={700} c="dimmed" tt="uppercase" px="sm" pt="sm" pb={4}>
                  {g.title}
                </Text>
              )}
              {items.map((n) => (
                <NavLink
                  key={n.href}
                  component={Link}
                  href={n.href}
                  label={n.label}
                  active={current?.href === n.href}
                  onClick={(e) => {
                    // Opening in a new tab leaves this page as it is
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    // Follow the link only once any unsaved changes are dealt with
                    e.preventDefault();
                    leavePage(() => {
                      close();
                      router.push(n.href);
                    });
                  }}
                />
              ))}
            </Stack>
          );
        })}
        <NavLink component="a" href="/" target="_blank" label="View website ↗" mt="auto" />
      </AppShell.Navbar>

      <AppShell.Main bg="gray.0">
        {allowed ? children : <Text c="dimmed">Your role ({ROLE_LABEL[role]}) does not have access to this section.</Text>}
      </AppShell.Main>
    </AppShell>
  );
}

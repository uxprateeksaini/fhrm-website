'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Badge, Button, Card, Collapse, Divider, Group, List, SimpleGrid, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { ACCESS, ROLE_LABEL, can, type Role } from './auth';

// What each admin section is for. Who may open it comes from ACCESS (the same map the panel
// and the security rules follow), so this guide can never drift from the real access.
type Section = keyof typeof ACCESS;

const SECTIONS: { key: Section; label: string; detail: string; links: { label: string; href: string }[] }[] = [
  { key: 'dashboard', label: 'Dashboard', detail: 'Counts of new applications, unread enquiries and open jobs', links: [] },
  {
    key: 'settings',
    label: 'Home and Contact pages',
    detail: 'Home page figures; email, phone, CIN, LinkedIn and office addresses',
    links: [
      { label: 'Home', href: '/admin/home' },
      { label: 'Contact', href: '/admin/contact' },
    ],
  },
  { key: 'milestones', label: 'About page', detail: 'Milestones in “Our Journey”: add, edit, reorder, show or hide', links: [{ label: 'About', href: '/admin/about' }] },
  { key: 'leaders', label: 'Leadership page', detail: 'Leader profiles, photos, biographies and their order', links: [{ label: 'Leadership', href: '/admin/leadership' }] },
  { key: 'gallery', label: 'People & Culture page', detail: 'The two photo galleries and their descriptions', links: [{ label: 'People & Culture', href: '/admin/people-culture' }] },
  { key: 'jobs', label: 'Careers page', detail: 'Add, edit, open, close or delete jobs', links: [{ label: 'Careers', href: '/admin/careers' }] },
  {
    key: 'applications',
    label: 'Job applications',
    detail: 'Read applications, download resumes, set status, write HR notes',
    links: [{ label: 'Applications', href: '/admin/applications' }],
  },
  {
    key: 'inquiries',
    label: 'Enquiries',
    detail: 'Read messages from the Contact page, mark read or unread, reply by email',
    links: [{ label: 'Enquiries', href: '/admin/inquiries' }],
  },
  { key: 'users', label: 'Users', detail: 'Add staff, change roles, disable accounts, send password links', links: [{ label: 'Users', href: '/admin/users' }] },
];

export const ROLE_SUMMARY: Record<Role, string> = {
  admin: 'Full access to everything, and the only role that can manage staff users.',
  editor: 'Looks after the website’s content and answers enquiries.',
  hr: 'Looks after hiring: jobs, applications and resumes, and answers enquiries.',
};

export const ROLE_COLOR: Record<Role, string> = { admin: 'navy', editor: 'violet', hr: 'teal' };

const DISPLAY_ORDER: Role[] = ['admin', 'editor', 'hr'];

const Tick = ({ ok }: { ok: boolean }) => (
  <ThemeIcon size={20} radius="xl" variant="light" color={ok ? 'green' : 'gray'} style={{ flexShrink: 0 }} aria-hidden="true">
    <Text fz={11} fw={700} lh={1}>
      {ok ? '✓' : '✕'}
    </Text>
  </ThemeIcon>
);

function RoleCard({ role }: { role: Role }) {
  const allowed = SECTIONS.filter((s) => can(role, s.key));
  const denied = SECTIONS.filter((s) => !can(role, s.key));
  return (
    <Card withBorder padding="lg" radius="md">
      <Group justify="space-between" align="center">
        <Badge size="lg" variant="filled" color={ROLE_COLOR[role]}>
          {ROLE_LABEL[role]}
        </Badge>
        <Text size="xs" c="dimmed">
          {allowed.length} of {SECTIONS.length} sections
        </Text>
      </Group>
      <Text size="sm" mt="sm" mih={40}>
        {ROLE_SUMMARY[role]}
      </Text>

      <Divider my="md" label="Can open" labelPosition="left" />
      <Stack gap={10}>
        {allowed.map((s) => (
          <Group key={s.key} gap="sm" wrap="nowrap" align="flex-start">
            <Tick ok />
            <div>
              <Text size="sm" fw={600} lh={1.3}>
                {s.label}
              </Text>
              <Text size="xs" c="dimmed">
                {s.detail}
              </Text>
            </div>
          </Group>
        ))}
      </Stack>

      {denied.length > 0 && (
        <>
          <Divider my="md" label="No access" labelPosition="left" />
          <Stack gap={8}>
            {denied.map((s) => (
              <Group key={s.key} gap="sm" wrap="nowrap">
                <Tick ok={false} />
                <Text size="sm" c="dimmed">
                  {s.label}
                </Text>
              </Group>
            ))}
          </Stack>
        </>
      )}
    </Card>
  );
}

/** Users page: what each role can do, side by side. Folded away until asked for. */
export function RolesGuide() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Group justify="space-between" align="flex-end" mt="xl" mb={open ? 'md' : 0} wrap="nowrap">
        <div>
          <Title order={2} size="h4">
            Roles & access
          </Title>
          <Text size="sm" c="dimmed">
            What Admin, Editor and HR can each open in this admin panel.
          </Text>
        </div>
        <Button
          variant="default"
          size="xs"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="roles-guide"
          rightSection={
            <span aria-hidden="true" style={{ display: 'inline-block', transition: 'transform 200ms', transform: open ? 'rotate(180deg)' : 'none' }}>
              ▾
            </span>
          }
        >
          {open ? 'Hide details' : 'Show details'}
        </Button>
      </Group>
      <Collapse expanded={open} id="roles-guide">
        <RolesGuideBody />
      </Collapse>
    </>
  );
}

function RolesGuideBody() {
  return (
    <>
      <Text size="sm" c="dimmed" mb="md">
        Pick the smallest role that covers someone’s work.
      </Text>
      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
        {DISPLAY_ORDER.map((r) => (
          <RoleCard key={r} role={r} />
        ))}
      </SimpleGrid>
      <Card withBorder mt="md" bg="gray.0">
        <Text size="sm" fw={600} mb={6}>
          Good to know
        </Text>
        <List size="sm" spacing={4} c="dimmed">
          <List.Item>Access is checked on the server too, not just hidden in the menu: a role cannot change what it has no access to.</List.Item>
          <List.Item>A new role or a disabled account takes effect straight away; the person is signed out and signs in again.</List.Item>
          <List.Item>An admin cannot remove their own admin role or disable their own account, so the panel always keeps an admin.</List.Item>
          <List.Item>Every role can answer enquiries; a reply is emailed from the website and the enquiry is marked Replied for good.</List.Item>
        </List>
      </Card>
    </>
  );
}

/** Dashboard: the signed-in person's own role and shortcuts to what they can open */
export function MyAccess({ role }: { role: Role }) {
  const links = SECTIONS.filter((s) => can(role, s.key)).flatMap((s) => s.links);
  return (
    <Card withBorder padding="lg" mt="xl" radius="md">
      <Group gap="sm" mb={4}>
        <Text fw={700}>Your access</Text>
        <Badge variant="filled" color={ROLE_COLOR[role]}>
          {ROLE_LABEL[role]}
        </Badge>
      </Group>
      <Text size="sm" c="dimmed" mb="md">
        {ROLE_SUMMARY[role]}
      </Text>
      <Group gap="xs">
        {links.map((l) => (
          <Button key={l.href} component={Link} href={l.href} size="xs" variant="default">
            {l.label}
          </Button>
        ))}
      </Group>
    </Card>
  );
}

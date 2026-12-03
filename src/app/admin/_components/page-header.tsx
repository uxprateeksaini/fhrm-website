'use client';

import type { ReactNode } from 'react';
import { Box, Button, Group, Text, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { useUnsavedGuard } from './draft';

type Props = {
  title: string;
  description?: ReactNode;
  dirty: boolean;
  saving: boolean;
  /** Disable saving, e.g. while a photo is still uploading */
  busy?: boolean;
  onSave: () => void;
  onDiscard: () => void;
  /** Extra buttons, e.g. “Add leader” */
  children?: ReactNode;
};

// Title of an admin page with its single “Save changes” button. Nothing on the page reaches
// the website until it is clicked. The header sticks below the top bar, so the button stays in reach.
export function PageHeader({ title, description, dirty, saving, busy, onSave, onDiscard, children }: Props) {
  useUnsavedGuard(dirty);

  const discard = () =>
    modals.openConfirmModal({
      title: 'Discard your changes?',
      children: <Text size="sm">Everything you changed on this page since the last save will be undone.</Text>,
      labels: { confirm: 'Discard', cancel: 'Keep editing' },
      confirmProps: { color: 'red' },
      onConfirm: onDiscard,
    });

  return (
    <Box
      mb="lg"
      mx="calc(var(--mantine-spacing-lg) * -1)"
      mt="calc(var(--mantine-spacing-lg) * -1)"
      px="lg"
      py="md"
      bg="gray.0"
      style={{
        position: 'sticky',
        top: 'var(--app-shell-header-height, 60px)',
        zIndex: 100,
        borderBottom: dirty ? '1px solid var(--mantine-color-gray-3)' : '1px solid transparent',
      }}
    >
      <Group justify="space-between" align="flex-start">
        <div>
          <Title order={1} size="h2">
            {title}
          </Title>
          {description && (
            <Text size="sm" c="dimmed" maw={640}>
              {description}
            </Text>
          )}
        </div>
        <Group gap="xs">
          {children}
          {dirty && (
            <>
              <Text size="sm" c="orange.8" fw={500}>
                Unsaved changes
              </Text>
              <Button variant="default" onClick={discard} disabled={saving}>
                Discard
              </Button>
            </>
          )}
          <Button onClick={onSave} loading={saving} disabled={!dirty || busy}>
            Save changes
          </Button>
        </Group>
      </Group>
    </Box>
  );
}

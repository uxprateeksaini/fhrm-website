'use client';

import { Card, Center, Loader, SimpleGrid, Stack, Text, TextInput } from '@mantine/core';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/settings-shared';
import { useDraftDoc } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

type HomeFields = Pick<SiteSettings, 'stats'>;

// What the home page can show and animate: a whole number, K for thousands, + at the end (20+, 240K+)
const VALUE_OK = /^\d{1,6}K?\+?$/i;
const valueError = (v: string) =>
  !v.trim() || VALUE_OK.test(v.trim()) ? null : 'Use digits only, with K for thousands and + at the end, e.g. 20+, 240K+';

export default function HomePage() {
  const page = useDraftDoc<HomeFields>(
    'settings/site',
    { stats: DEFAULT_SETTINGS.stats },
    {
      prepare: (f) => ({ stats: f.stats.map((s) => ({ label: s.label.trim(), value: s.value.trim().toUpperCase() })) }),
      validate: (f) => {
        const i = f.stats.findIndex((s) => valueError(s.value));
        return i < 0 ? null : `Figure ${i + 1}: ${valueError(f.stats[i].value)}.`;
      },
      savedMessage: 'The home page will show the new figures in about a minute.',
    },
  );
  const { form } = page;

  return (
    <>
      <PageHeader
        title="Home"
        description="The “FHRM at a Glance” figures. The first figure also appears on the home page photo."
        dirty={page.dirty}
        saving={page.saving}
        onSave={page.save}
        onDiscard={page.discard}
      />

      {!form ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : (
        <Card withBorder padding="lg" maw={900}>
          <Text fw={700}>FHRM at a Glance</Text>
          <Text size="sm" c="dimmed" mb="md">
            Leave a value empty to show “XX+” until the figure is confirmed. Add + for “20+”, K for thousands (“240K+”).
          </Text>
          <Stack gap="xs">
            {form.stats.map((s, i) => {
              const update = (patch: Partial<typeof s>) =>
                page.set(
                  'stats',
                  form.stats.map((x, k) => (k === i ? { ...x, ...patch } : x)),
                );
              return (
                <SimpleGrid key={i} cols={{ base: 1, sm: 2 }}>
                  <TextInput label={`Figure ${i + 1} label`} maxLength={40} value={s.label} onChange={(e) => update({ label: e.currentTarget.value })} />
                  <TextInput
                    label="Value"
                    placeholder="e.g. 500+"
                    maxLength={10}
                    value={s.value}
                    error={valueError(s.value)}
                    onChange={(e) => update({ value: e.currentTarget.value })}
                  />
                </SimpleGrid>
              );
            })}
          </Stack>
        </Card>
      )}
    </>
  );
}

'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  ActionIcon,
  Button,
  Card,
  Center,
  Fieldset,
  Group,
  Loader,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { useAuth } from '../_components/auth';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/settings-shared';

const STAT_HINT = 'Leave empty to show “XX+” until the figure is confirmed. Add + for “20+”.';

export default function SettingsPage() {
  const { user } = useAuth();
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getDoc(doc(db, 'settings/site')).then((snap) => setForm({ ...DEFAULT_SETTINGS, ...(snap.data() as Partial<SiteSettings>) }));
  }, []);

  if (!form) {
    return (
      <Center py="xl">
        <Loader />
      </Center>
    );
  }

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => setForm({ ...form, [key]: value });

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const clean: SiteSettings = {
        ...form,
        email: form.email.trim(),
        phone: form.phone.trim(),
        cin: form.cin.trim(),
        linkedin: form.linkedin.trim(),
        offices: form.offices.map((o) => ({ ...o, name: o.name.trim(), lines: o.lines.map((l) => l.trim()).filter(Boolean) })),
        stats: form.stats.map((s) => ({ label: s.label.trim(), value: s.value.trim() })),
      };
      await setDoc(doc(db, 'settings/site'), { ...clean, updatedAt: serverTimestamp(), updatedBy: user?.email ?? '' });
      notifications.show({ color: 'green', title: 'Saved', message: 'The website will show the new details in a few seconds.' });
    } catch (err) {
      console.error(err);
      notifications.show({ color: 'red', title: 'Not saved', message: 'You may not have permission, or the connection failed.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save}>
      <Group justify="space-between" mb="lg">
        <Title order={1} size="h2">
          Site settings
        </Title>
        <Button type="submit" loading={saving}>
          Save changes
        </Button>
      </Group>

      <Stack gap="lg" maw={900}>
        <Fieldset legend="Contact details (header and footer)">
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <TextInput label="Email" type="email" required value={form.email} onChange={(e) => set('email', e.currentTarget.value)} />
            <TextInput label="Telephone" placeholder="+91 …" value={form.phone} onChange={(e) => set('phone', e.currentTarget.value)} />
            <TextInput label="CIN" value={form.cin} onChange={(e) => set('cin', e.currentTarget.value)} />
            <TextInput
              label="LinkedIn page URL"
              type="url"
              placeholder="https://www.linkedin.com/company/…"
              value={form.linkedin}
              onChange={(e) => set('linkedin', e.currentTarget.value)}
            />
          </SimpleGrid>
        </Fieldset>

        <Fieldset legend="Offices">
          <Stack>
            {form.offices.map((o, i) => {
              const update = (patch: Partial<typeof o>) =>
                set(
                  'offices',
                  form.offices.map((x, k) => (k === i ? { ...x, ...patch } : x)),
                );
              return (
                <Card key={i} withBorder>
                  <Group justify="space-between" mb="xs">
                    <Text fw={600}>{i === 0 ? 'Main office (shown in the footer)' : `Office ${i + 1}`}</Text>
                    {form.offices.length > 1 && (
                      <ActionIcon
                        variant="subtle"
                        color="red"
                        aria-label="Remove office"
                        onClick={() =>
                          set(
                            'offices',
                            form.offices.filter((_, k) => k !== i),
                          )
                        }
                      >
                        ✕
                      </ActionIcon>
                    )}
                  </Group>
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    <TextInput label="Name" value={o.name} onChange={(e) => update({ name: e.currentTarget.value })} />
                    <TextInput
                      label="Google Maps link"
                      type="url"
                      value={o.mapsUrl}
                      onChange={(e) => update({ mapsUrl: e.currentTarget.value })}
                    />
                  </SimpleGrid>
                  <Textarea
                    mt="sm"
                    label="Address"
                    description="One line per row"
                    autosize
                    minRows={3}
                    value={o.lines.join('\n')}
                    onChange={(e) => update({ lines: e.currentTarget.value.split('\n') })}
                  />
                </Card>
              );
            })}
            <Group>
              <Button variant="light" onClick={() => set('offices', [...form.offices, { name: '', lines: [], mapsUrl: '' }])}>
                Add office
              </Button>
            </Group>
          </Stack>
        </Fieldset>

        <Fieldset legend="FHRM at a Glance (home page)">
          <Text size="sm" c="dimmed" mb="sm">
            {STAT_HINT} The first figure also appears on the home page photo.
          </Text>
          <Stack gap="xs">
            {form.stats.map((s, i) => (
              <SimpleGrid key={i} cols={{ base: 1, sm: 2 }}>
                <TextInput
                  label={`Figure ${i + 1} label`}
                  value={s.label}
                  onChange={(e) =>
                    set(
                      'stats',
                      form.stats.map((x, k) => (k === i ? { ...x, label: e.currentTarget.value } : x)),
                    )
                  }
                />
                <TextInput
                  label="Value"
                  placeholder="e.g. 500+"
                  value={s.value}
                  onChange={(e) =>
                    set(
                      'stats',
                      form.stats.map((x, k) => (k === i ? { ...x, value: e.currentTarget.value } : x)),
                    )
                  }
                />
              </SimpleGrid>
            ))}
          </Stack>
        </Fieldset>

        <Group>
          <Button type="submit" loading={saving}>
            Save changes
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

'use client';

import { ActionIcon, Button, Card, Center, Fieldset, Group, Loader, SimpleGrid, Stack, Text, TextInput, Textarea } from '@mantine/core';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/settings-shared';
import { useDraftDoc } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

type ContactFields = Pick<SiteSettings, 'email' | 'phone' | 'cin' | 'linkedin' | 'offices'>;

const { email, phone, cin, linkedin, offices } = DEFAULT_SETTINGS;

// Telephone: digits with spaces, +, - or brackets, 7–15 digits in all; empty is allowed
const phoneError = (v: string) => {
  const t = v.trim();
  if (!t) return null;
  const digits = t.replace(/\D/g, '').length;
  return /[^\d\s+\-()]/.test(t) || digits < 7 || digits > 15 ? 'Enter a phone number: 7–15 digits, with spaces, + or - if needed.' : null;
};
const mapsError = (v: string) => (v.trim() && !/^https:\/\/\S+$/.test(v.trim()) ? 'The map link must start with https://' : null);

export default function ContactPage() {
  const page = useDraftDoc<ContactFields>(
    'settings/site',
    { email, phone, cin, linkedin, offices },
    {
      prepare: (f) => ({
        email: f.email.trim(),
        phone: f.phone.trim(),
        cin: f.cin.trim(),
        linkedin: f.linkedin.trim(),
        offices: f.offices.map((o) => ({ ...o, name: o.name.trim(), lines: o.lines.map((l) => l.trim()).filter(Boolean) })),
      }),
      validate: (f) => {
        if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return 'Enter a valid email address.';
        if (phoneError(f.phone)) return `Telephone: ${phoneError(f.phone)}`;
        if (f.linkedin.trim() && !/^https:\/\//.test(f.linkedin.trim())) return 'The LinkedIn link must start with https://';
        const office = f.offices.findIndex((o) => mapsError(o.mapsUrl));
        if (office >= 0) return `Office ${office + 1}: ${mapsError(f.offices[office].mapsUrl)}`;
        return null;
      },
      savedMessage: 'The Contact page, header and footer will update in about a minute.',
    },
  );
  const { form, set } = page;

  return (
    <>
      <PageHeader
        title="Contact"
        description="Contact details and offices. They appear on the Contact page and in the header and footer of every page."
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
        <Stack gap="lg" maw={900}>
          <Fieldset legend="Contact details">
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <TextInput label="Email" type="email" required maxLength={100} value={form.email} onChange={(e) => set('email', e.currentTarget.value)} />
              <TextInput
                label="Telephone"
                placeholder="+91 …"
                maxLength={20}
                value={form.phone}
                error={phoneError(form.phone)}
                onChange={(e) => set('phone', e.currentTarget.value)}
              />
              <TextInput label="CIN" maxLength={25} value={form.cin} onChange={(e) => set('cin', e.currentTarget.value)} />
              <TextInput
                label="LinkedIn page URL"
                maxLength={200}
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
                      <TextInput label="Name" maxLength={80} value={o.name} onChange={(e) => update({ name: e.currentTarget.value })} />
                      <TextInput
                        label="Google Maps link"
                        type="url"
                        maxLength={500}
                        value={o.mapsUrl}
                        error={mapsError(o.mapsUrl)}
                        onChange={(e) => update({ mapsUrl: e.currentTarget.value })}
                      />
                    </SimpleGrid>
                    <Textarea
                      mt="sm"
                      label="Address"
                      maxLength={300}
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
        </Stack>
      )}
    </>
  );
}

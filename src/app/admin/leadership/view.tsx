'use client';

import { useState, type FormEvent } from 'react';
import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Card,
  Center,
  Drawer,
  FileButton,
  Group,
  Image,
  Loader,
  Radio,
  Stack,
  Switch,
  Table,
  Text,
  TextInput,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { LEADER_GROUPS, initials, type Leader } from '@/lib/content-shared';
import { RichText } from '../_components/rich-text';
import { IMAGE_ACCEPT, LEADER_FIT, errorMessage, uploadImage } from '../_components/images';
import { isNew, newId, useDraftList } from '../_components/draft';
import { PageHeader } from '../_components/page-header';

const EMPTY: Omit<Leader, 'id'> = { name: '', role: '', group: 'team', bio: '', linkedin: '', photo: null, visible: true, order: 1000 };

export default function LeadershipPage() {
  const list = useDraftList<Leader>('leaders', EMPTY, {
    sort: (a, b) => a.order - b.order || a.name.localeCompare(b.name),
    renumber: true,
    images: (l) => [l.photo?.path],
    savedMessage: 'The Leadership page will update in about a minute.',
  });
  const [editing, setEditing] = useState<Leader | null>(null);
  const leaders = list.items;
  const sameGroup = (a: Leader, b: Leader) => a.group === b.group;

  return (
    <>
      <PageHeader
        title="Leadership"
        description="Profiles on the Leadership page, in the order shown here."
        dirty={list.dirty}
        saving={list.saving}
        onSave={list.save}
        onDiscard={list.discard}
      >
        <Button variant="light" onClick={() => setEditing({ ...EMPTY, id: newId() })}>
          Add leader
        </Button>
      </PageHeader>

      {!leaders ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : (
        LEADER_GROUPS.map((g) => {
          const group = leaders.filter((l) => l.group === g.value);
          return (
            <Card withBorder p={0} mb="lg" key={g.value}>
              <Text fw={600} px="md" pt="md" pb="xs">
                {g.value === 'featured' ? 'Featured profiles' : 'Leadership team'}
              </Text>
              {!group.length ? (
                <Text c="dimmed" size="sm" px="md" pb="md">
                  Nobody in this group.
                </Text>
              ) : (
                <Table.ScrollContainer minWidth={600}>
                  <Table verticalSpacing="sm">
                    <Table.Tbody>
                      {group.map((l, i) => (
                        <Table.Tr key={l.id} opacity={l.visible ? 1 : 0.55}>
                          <Table.Td w={56}>
                            <Avatar src={l.photo?.src} radius="xl" color="navy">
                              {initials(l.name)}
                            </Avatar>
                          </Table.Td>
                          <Table.Td>
                            <Text fw={600}>
                              {l.name}{' '}
                              {isNew(l.id) && (
                                <Text span size="xs" c="blue">
                                  (new)
                                </Text>
                              )}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {l.role}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <Group gap={6}>
                              {!l.bio && (
                                <Badge color="yellow" variant="light">
                                  No bio
                                </Badge>
                              )}
                              {!l.photo && (
                                <Badge color="gray" variant="light">
                                  No photo
                                </Badge>
                              )}
                            </Group>
                          </Table.Td>
                          <Table.Td>
                            <Switch label="Show" checked={l.visible} onChange={() => list.update(l.id, { visible: !l.visible })} />
                          </Table.Td>
                          <Table.Td>
                            <Group gap={4} justify="flex-end" wrap="nowrap">
                              <ActionIcon variant="subtle" aria-label={`Move ${l.name} up`} disabled={i === 0} onClick={() => list.move(l.id, -1, sameGroup)}>
                                ↑
                              </ActionIcon>
                              <ActionIcon
                                variant="subtle"
                                aria-label={`Move ${l.name} down`}
                                disabled={i === group.length - 1}
                                onClick={() => list.move(l.id, 1, sameGroup)}
                              >
                                ↓
                              </ActionIcon>
                              <Button size="xs" variant="default" onClick={() => setEditing(l)}>
                                Edit
                              </Button>
                              <ActionIcon variant="subtle" color="red" aria-label={`Remove ${l.name}`} onClick={() => list.remove(l.id)}>
                                ✕
                              </ActionIcon>
                            </Group>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
              )}
            </Card>
          );
        })
      )}

      <Drawer
        opened={!!editing}
        onClose={() => setEditing(null)}
        position="right"
        size="xl"
        title={<Text fw={700}>{editing && !isNew(editing.id) ? 'Edit leader' : 'New leader'}</Text>}
      >
        {editing && (
          <LeaderForm
            key={editing.id}
            initial={editing}
            onUpload={list.trackUpload}
            onApply={(l) => {
              list.upsert(l);
              setEditing(null);
            }}
            onCancel={() => setEditing(null)}
          />
        )}
      </Drawer>
    </>
  );
}

type FormProps = { initial: Leader; onUpload: (path: string) => void; onApply: (l: Leader) => void; onCancel: () => void };

function LeaderForm({ initial, onUpload, onApply, onCancel }: FormProps) {
  const [d, setD] = useState<Leader>(initial);
  const [uploading, setUploading] = useState(false);

  async function pickPhoto(file: File | null) {
    if (!file) return;
    setUploading(true);
    try {
      const photo = await uploadImage(file, 'leaders', LEADER_FIT);
      onUpload(photo.path);
      setD((x) => ({ ...x, photo }));
    } catch (err) {
      console.error(err);
      notifications.show({ color: 'red', title: 'Could not upload the photo', message: errorMessage(err) });
    } finally {
      setUploading(false);
    }
  }

  function apply(e: FormEvent) {
    e.preventDefault();
    const linkedin = d.linkedin.trim();
    if (linkedin && !/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(linkedin)) {
      notifications.show({ color: 'red', message: 'Enter a LinkedIn link starting with https://www.linkedin.com/' });
      return;
    }
    onApply({ ...d, name: d.name.trim(), role: d.role.trim(), linkedin });
  }

  return (
    <form onSubmit={apply}>
      <Stack>
        <Group align="flex-start" wrap="nowrap">
          {d.photo ? (
            <Image src={d.photo.src} alt="" w={120} h={150} radius="md" fit="cover" />
          ) : (
            <Center w={120} h={150} bg="navy.8" c="white" style={{ borderRadius: 12, flexShrink: 0 }}>
              <Text fz={32} fw={600}>
                {initials(d.name) || '?'}
              </Text>
            </Center>
          )}
          <Stack gap="xs">
            <Text size="sm" fw={500}>
              Photo
            </Text>
            <Text size="xs" c="dimmed">
              A portrait photo, JPG, PNG or WebP. It is cropped to 4:5 and resized automatically. Without a photo the initials are shown.
            </Text>
            <Group gap="xs">
              <FileButton onChange={pickPhoto} accept={IMAGE_ACCEPT}>
                {(props) => (
                  <Button {...props} size="xs" variant="light" loading={uploading}>
                    {d.photo ? 'Replace photo' : 'Upload photo'}
                  </Button>
                )}
              </FileButton>
              {d.photo && (
                <Button size="xs" variant="subtle" color="red" onClick={() => setD({ ...d, photo: null })}>
                  Remove photo
                </Button>
              )}
            </Group>
          </Stack>
        </Group>

        <TextInput label="Name" required maxLength={100} value={d.name} onChange={(e) => setD({ ...d, name: e.currentTarget.value })} />
        <TextInput label="Job title" required maxLength={150} value={d.role} onChange={(e) => setD({ ...d, role: e.currentTarget.value })} />
        <Radio.Group
          label="Where it appears"
          value={d.group}
          onChange={(v) => setD({ ...d, group: v as Leader['group'] })}
        >
          <Stack gap="xs" mt={6}>
            {LEADER_GROUPS.map((g) => (
              <Radio key={g.value} value={g.value} label={g.label} description={g.description} />
            ))}
          </Stack>
        </Radio.Group>
        <TextInput
          label="LinkedIn profile"
          maxLength={200}
          type="url"
          placeholder="https://www.linkedin.com/in/…"
          value={d.linkedin}
          onChange={(e) => setD({ ...d, linkedin: e.currentTarget.value })}
        />
        <RichText label="Biography" value={d.bio} onChange={(v) => setD((x) => ({ ...x, bio: v }))} />
        <Text size="xs" c="dimmed" mt={-8}>
          {d.group === 'team'
            ? 'The first paragraph is shown on the card; “See more” opens the full biography.'
            : 'The full biography is shown beside the photo.'}
        </Text>
        <Switch label="Show on the website" checked={d.visible} onChange={(e) => setD({ ...d, visible: e.currentTarget.checked })} />
        <Text size="xs" c="dimmed">
          Goes live when you click “Save changes” on the page.
        </Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={uploading}>
            Apply
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

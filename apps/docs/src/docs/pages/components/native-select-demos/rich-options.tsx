import { Avatar, AvatarFallback, AvatarGroup } from '@taxonlabs/fern/avatar';
import { Badge } from '@taxonlabs/fern/badge';
import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Kbd } from '@taxonlabs/fern/kbd';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Progress } from '@taxonlabs/fern/progress';
import {
  cdxIconArticle,
  cdxIconBookmark,
  cdxIconDownload,
  cdxIconEdit,
  cdxIconHistory,
  cdxIconMapPin,
  cdxIconSpeechBubble,
  cdxIconStar,
  cdxIconUserAvatar,
} from '@wikimedia/codex-icons';
import { For } from 'solid-js';

const colors = [
  { name: 'Blue', swatch: 'bg-blue-500' },
  { name: 'Green', swatch: 'bg-green-500' },
  { name: 'Purple', swatch: 'bg-purple-500' },
];

const reviewers = [
  { name: 'Alice Lewis', initials: 'AL' },
  { name: 'James Wilson', initials: 'JW' },
  { name: 'Sofia Rossi', initials: 'SR' },
];

const teams = [
  { name: 'Editors', members: ['AL', 'JW', 'SR'] },
  { name: 'Reviewers', members: ['PT', 'MK'] },
  { name: 'Translators', members: ['DB', 'AK', 'JS'] },
];

const projects = [
  { name: 'Local history', progress: 72 },
  { name: 'World heritage', progress: 45 },
  { name: 'Natural sciences', progress: 90 },
];

const namespaces = [
  { id: '0', name: 'Article', count: '1,428,350' },
  { id: '1', name: 'Talk', count: '82,140' },
  { id: '2', name: 'User', count: '125,300' },
];

const languages = [
  { code: 'vi', name: 'Tiếng Việt', english: 'Vietnamese' },
  { code: 'ar', name: 'العربية', english: 'Arabic' },
  { code: 'ja', name: '日本語', english: 'Japanese' },
];

const commands = [
  { name: 'Bold', shortcut: 'Ctrl+B' },
  { name: 'Italic', shortcut: 'Ctrl+I' },
  { name: 'Insert link', shortcut: 'Ctrl+K' },
];

const icons = [
  { name: 'Star', icon: cdxIconStar },
  { name: 'Bookmark', icon: cdxIconBookmark },
  { name: 'Pin', icon: cdxIconMapPin },
  { name: 'Article', icon: cdxIconArticle },
  { name: 'Talk', icon: cdxIconSpeechBubble },
  { name: 'History', icon: cdxIconHistory },
  { name: 'Edit', icon: cdxIconEdit },
  { name: 'User', icon: cdxIconUserAvatar },
  { name: 'Download', icon: cdxIconDownload },
];

export default function NativeSelectRichOptionsDemo() {
  return (
    <FieldGroup class="w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]">
      <Field>
        <Label>Font family</Label>
        <NativeSelect>
          <option value="sans">
            <span class="font-sans">Inter</span>
          </option>
          <option value="serif">
            <span class="font-serif">Source Serif 4</span>
          </option>
          <option value="mono">
            <span class="font-mono">JetBrains Mono</span>
          </option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Highlight color</Label>
        <NativeSelect checkmark="end">
          <For each={colors}>
            {(color) => (
              <option value={color.name}>
                <span class="flex items-center gap-2">
                  <span class={['size-3 rounded-circle', color.swatch]} />
                  {color.name}
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Assigned reviewer</Label>
        <NativeSelect checkmark="end">
          <For each={reviewers}>
            {(reviewer) => (
              <option value={reviewer.name}>
                <span class="flex items-center gap-2">
                  <Avatar size="sm" class="ring-2 ring-surface-base" aria-hidden="true">
                    <AvatarFallback
                      data-initials={reviewer.initials}
                      class="before:content-[attr(data-initials)]"
                    />
                  </Avatar>
                  {reviewer.name}
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Team</Label>
        <NativeSelect checkmark="end">
          <For each={teams}>
            {(team) => (
              <option value={team.name}>
                <div class="flex items-center gap-2">
                  <AvatarGroup aria-hidden="true" class="[--fern-avatar-group-overlap:0.25rem]">
                    <For each={team.members}>
                      {(initials) => (
                        <Avatar size="sm">
                          <AvatarFallback
                            data-initials={initials}
                            class="before:content-[attr(data-initials)]"
                          />
                        </Avatar>
                      )}
                    </For>
                  </AvatarGroup>
                  {team.name}
                </div>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Review status</Label>
        <NativeSelect>
          <option value="reviewed">
            <Badge status="success">Reviewed</Badge>
          </option>
          <option value="pending">
            <Badge status="warning">Needs review</Badge>
          </option>
          <option value="rejected">
            <Badge status="error">Rejected</Badge>
          </option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Translation project</Label>
        <NativeSelect>
          <For each={projects}>
            {(project) => (
              <option value={project.name} aria-description={`${project.progress}% complete`}>
                <div class="grid w-full gap-1">
                  <span class="flex items-center justify-between gap-2">
                    {project.name}
                    <span data-description={`${project.progress}%`} class="mt-0" />
                  </span>
                  <Progress
                    size="sm"
                    value={project.progress}
                    aria-hidden="true"
                    class="rounded-base ring-1 ring-surface-base in-selected-content:hidden"
                  />
                </div>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Namespace</Label>
        <NativeSelect>
          <For each={namespaces}>
            {(namespace) => (
              <option value={namespace.id} aria-description={`${namespace.count} pages`}>
                <span class="flex w-full items-center justify-between gap-2">
                  {namespace.name}
                  <span data-description={namespace.count} class="mt-0" />
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Language</Label>
        <NativeSelect>
          <For each={languages}>
            {(language) => (
              <option value={language.code} aria-description={language.english}>
                <span class="flex w-full items-center justify-between gap-2">
                  <bdi lang={language.code}>{language.name}</bdi>
                  <span data-description={language.english} class="mt-0" />
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Editor command</Label>
        <NativeSelect>
          <For each={commands}>
            {(command) => (
              <option value={command.name} aria-description={command.shortcut}>
                <span class="flex w-full items-center justify-between gap-2">
                  {command.name}
                  <Kbd
                    variant="soft"
                    size="sm"
                    dir="ltr"
                    aria-hidden="true"
                    data-shortcut={command.shortcut}
                    class="before:content-[attr(data-shortcut)] in-selected-content:hidden"
                  />
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Shortcut icon</Label>
        <NativeSelect checkmark="none" class="open:picker:grid picker:grid-cols-3 picker:gap-x-0.5">
          <For each={icons}>
            {(item) => (
              <option value={item.name}>
                <span
                  class="
                    flex w-full flex-col items-center gap-1 text-extra-small
                    in-selected-content:flex-row in-selected-content:gap-2 in-selected-content:text-small
                  "
                >
                  <Icon icon={item.icon} />
                  {item.name}
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

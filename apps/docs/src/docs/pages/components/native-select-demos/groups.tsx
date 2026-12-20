import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { cdxIconArticle, cdxIconSpeechBubble } from '@wikimedia/codex-icons';
import { For } from 'solid-js';

const groups = [
  {
    label: 'Pages',
    icon: cdxIconArticle,
    options: [
      { value: '0', label: 'Article' },
      { value: '2', label: 'User' },
      { value: '6', label: 'File' },
      { value: '10', label: 'Template' },
      { value: '12', label: 'Help' },
      { value: '14', label: 'Category' },
    ],
  },
  {
    label: 'Discussions',
    icon: cdxIconSpeechBubble,
    options: [
      { value: '1', label: 'Talk' },
      { value: '3', label: 'User talk' },
      { value: '7', label: 'File talk' },
      { value: '11', label: 'Template talk' },
      { value: '13', label: 'Help talk' },
      { value: '15', label: 'Category talk' },
    ],
  },
];

export default function NativeSelectGroupsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Namespace</Label>
        <NativeSelect>
          <option value="">All namespaces</option>
          <For each={groups}>
            {(group) => (
              <optgroup label={group.label}>
                <For each={group.options}>
                  {(option) => <option value={option.value}>{option.label}</option>}
                </For>
              </optgroup>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Namespace with custom group labels</Label>
        <NativeSelect>
          <For each={groups}>
            {(group) => (
              <optgroup label={group.label}>
                <legend class="flex items-center gap-2">
                  <Icon icon={group.icon} />
                  {group.label}
                </legend>
                <For each={group.options}>
                  {(option) => <option value={option.value}>{option.label}</option>}
                </For>
              </optgroup>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Namespace with sticky group labels</Label>
        <NativeSelect class="picker:[max-block-size:10rem]">
          <For each={groups}>
            {(group) => (
              <optgroup label={group.label}>
                <legend data-sticky>{group.label}</legend>
                <For each={group.options}>
                  {(option) => <option value={option.value}>{option.label}</option>}
                </For>
              </optgroup>
            )}
          </For>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import {
  cdxIconLogoWikimediaCommons,
  cdxIconLogoWikipedia,
  cdxIconLogoWiktionary,
} from '@wikimedia/codex-icons';
import { For } from 'solid-js';

const projects = [
  {
    label: 'Wikimedia Commons',
    icon: cdxIconLogoWikimediaCommons,
    description: 'Freely usable media files',
  },
  {
    label: 'Wikipedia',
    icon: cdxIconLogoWikipedia,
    description: 'The free encyclopedia',
  },
  {
    label: 'Wiktionary',
    icon: cdxIconLogoWiktionary,
    description: 'The free dictionary',
  },
];

export default function NativeSelectWithIconsAndDescriptionsDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Project</Label>
      <NativeSelect checkmark="end">
        <For each={projects}>
          {(project) => (
            <option value={project.label} aria-description={project.description}>
              <span class="flex items-start gap-2">
                <Icon icon={project.icon} />
                <span>
                  {project.label}
                  <span data-description={project.description} />
                </span>
              </span>
            </option>
          )}
        </For>
      </NativeSelect>
    </Field>
  );
}

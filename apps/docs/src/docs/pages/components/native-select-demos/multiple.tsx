import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { For } from 'solid-js';

const projects = [
  {
    label: 'Wikimedia Commons',
    defaultSelected: true,
    description: 'Freely usable media files',
  },
  {
    label: 'Wikipedia',
    defaultSelected: true,
    description: 'The free encyclopedia',
  },
  {
    label: 'Wiktionary',
    description: 'The free dictionary',
  },
];

export default function NativeSelectMultipleDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Namespaces (multiple allowed)</Label>
        <NativeSelect multiple name="namespaces">
          <option value="0" defaultSelected>
            Article
          </option>
          <option value="1">Talk</option>
          <option value="2">User</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Projects (multiple allowed)</Label>
        <NativeSelect multiple name="projects" checkmark="end">
          <For each={projects}>
            {(project) => (
              <option
                value={project.label}
                defaultSelected={project.defaultSelected}
                data-description={project.description}
                aria-description={project.description}
              >
                {project.label}
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

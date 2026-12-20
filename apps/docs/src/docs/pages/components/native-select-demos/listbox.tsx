import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { For } from 'solid-js';

const projects = ['Wikipedia', 'Wiktionary', 'Wikibooks', 'Wikisource', 'Wikiquote', 'Wikivoyage'];

export default function NativeSelectListboxDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Primary project</Label>
        <NativeSelect rows={4}>
          <For each={projects}>
            {(project) => <option defaultSelected={project === 'Wikipedia'}>{project}</option>}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Other projects (multiple allowed)</Label>
        <NativeSelect multiple rows={4}>
          <For each={projects}>
            {(project) => (
              <option defaultSelected={project === 'Wiktionary' || project === 'Wikisource'}>
                {project}
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

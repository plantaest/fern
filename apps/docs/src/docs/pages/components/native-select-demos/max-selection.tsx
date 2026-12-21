import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createSignal, For } from 'solid-js';

const projects = ['Wikipedia', 'Wiktionary', 'Wikibooks', 'Wikisource'];
const limit = 2;

export default function NativeSelectMaxSelectionDemo() {
  const [selected, setSelected] = createSignal<string[]>([]);

  return (
    <Field class="w-full max-w-sm">
      <Label>Projects</Label>
      <NativeSelect
        multiple
        value={selected()}
        onChange={(event) => {
          const options = event.currentTarget.selectedOptions;
          const next = Array.from(options, (option) => option.value);
          setSelected(next.length <= limit ? next : [...selected()]);
        }}
      >
        <For each={projects}>
          {(project) => (
            <option disabled={selected().length >= limit && !selected().includes(project)}>
              {project}
            </option>
          )}
        </For>
      </NativeSelect>
      <FieldDescription>
        <bdi>Select up to {limit} projects.</bdi>
      </FieldDescription>
    </Field>
  );
}

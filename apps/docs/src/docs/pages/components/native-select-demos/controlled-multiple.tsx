import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createSignal, For } from 'solid-js';

const projects = ['Wikipedia', 'Wiktionary', 'Wikibooks', 'Wikisource'];

export default function NativeSelectControlledMultipleDemo() {
  const initial = ['Wikipedia', 'Wiktionary'];
  const [selected, setSelected] = createSignal(initial);

  return (
    <Field class="w-full max-w-sm">
      <Label>Projects (multiple allowed)</Label>
      <NativeSelect
        multiple
        value={selected()}
        onChange={(event) => {
          const options = event.currentTarget.selectedOptions;
          setSelected(Array.from(options, (option) => option.value));
        }}
      >
        <For each={projects}>
          {(project) => <option defaultSelected={initial.includes(project)}>{project}</option>}
        </For>
      </NativeSelect>
      <p class="text-small text-content-subtle">
        <bdi>Selected: {selected().join(', ') || 'None'}</bdi>
      </p>
      <div class="flex gap-2">
        <Button
          variant="surface"
          disabled={selected().length === projects.length}
          onClick={() => setSelected(projects)}
        >
          Select all
        </Button>
        <Button variant="ghost" disabled={!selected().length} onClick={() => setSelected([])}>
          Clear
        </Button>
      </div>
    </Field>
  );
}

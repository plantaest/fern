import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createSignal, For } from 'solid-js';

const pages = [
  { title: 'Hanoi', edits: 12 },
  { title: 'Da Nang', edits: 5 },
  { title: 'Hue', edits: 8 },
];

export default function NativeSelectSortingDemo() {
  const [sort, setSort] = createSignal('edits');
  const sortedPages = () =>
    [...pages].sort((a, b) =>
      sort() === 'edits' ? b.edits - a.edits : a.title.localeCompare(b.title),
    );

  return (
    <div class="grid w-full max-w-sm gap-2">
      <Field class="flex items-center justify-end gap-1">
        <Label>Sort by</Label>
        <NativeSelect
          class="picker:min-w-32"
          variant="ghost"
          value={sort()}
          onChange={(event) => setSort(event.currentTarget.value)}
        >
          <option value="edits">Most edits</option>
          <option value="title">Page title</option>
        </NativeSelect>
      </Field>
      <For each={sortedPages()}>
        {(page) => (
          <div class="flex justify-between border-t border-line-subtle pt-2 text-small">
            {page.title}
            <bdi class="text-content-subtle">{page.edits} edits</bdi>
          </div>
        )}
      </For>
    </div>
  );
}

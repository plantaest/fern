import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { For } from 'solid-js';

const formats = [
  { label: 'CSV', description: 'Comma-separated values' },
  { label: 'TSV', description: 'Tab-separated values' },
  { label: 'JSON', description: 'Structured data with nested fields' },
];

export default function NativeSelectWithDescriptionsDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Export format</Label>
      <NativeSelect>
        <For each={formats}>
          {(format) => (
            <option
              value={format.label}
              data-description={format.description}
              aria-description={format.description}
            >
              {format.label}
            </option>
          )}
        </For>
      </NativeSelect>
    </Field>
  );
}

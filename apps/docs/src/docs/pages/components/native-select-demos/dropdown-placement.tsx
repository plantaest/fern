import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectDropdownPlacementDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Sort by</Label>
      <NativeSelect
        class="
          picker:[position-area:start_span-end]
          picker:[position-try-order:normal]
          picker:[position-try-fallbacks:flip-block]
        "
      >
        <option>Relevance</option>
        <option>Most recent edit</option>
        <option>Page title</option>
      </NativeSelect>
    </Field>
  );
}

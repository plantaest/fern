import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectPlaceholderDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Namespace</Label>
        <NativeSelect placeholder="Select a namespace">
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Export format</Label>
        <NativeSelect placeholder={{ text: 'Select a format', disabled: true, hidden: true }}>
          <option>CSV</option>
          <option>JSON</option>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

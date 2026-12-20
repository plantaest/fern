import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectDisabledDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field disabled>
        <Label>Project</Label>
        <NativeSelect>
          <option>Wikipedia</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Export format</Label>
        <NativeSelect>
          <option>CSV</option>
          <option disabled>TSV</option>
          <option>JSON</option>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

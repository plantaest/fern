import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectWithoutCheckmarkDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Results per page</Label>
      <NativeSelect checkmark="none">
        <option>20</option>
        <option>50</option>
        <option>100</option>
      </NativeSelect>
    </Field>
  );
}

import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectChevronDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Page type</Label>
      <NativeSelect class="open:picker-icon:rotate-180 open:picker-icon:text-content-progressive">
        <option>Article</option>
        <option>Talk</option>
        <option>User</option>
      </NativeSelect>
    </Field>
  );
}

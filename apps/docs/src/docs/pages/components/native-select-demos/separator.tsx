import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectSeparatorDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Namespace</Label>
      <NativeSelect>
        <option value="">All namespaces</option>
        <hr />
        <option value="0">Article</option>
        <option value="1">Talk</option>
        <option value="2">User</option>
        <option value="12">Help</option>
      </NativeSelect>
    </Field>
  );
}

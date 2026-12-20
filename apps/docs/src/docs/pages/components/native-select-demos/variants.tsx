import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectVariantsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>
          Namespace <code>outline</code>
        </Label>
        <NativeSelect>
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>
          Namespace <code>soft</code>
        </Label>
        <NativeSelect variant="soft">
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>
          Namespace <code>ghost</code>
        </Label>
        <NativeSelect variant="ghost">
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

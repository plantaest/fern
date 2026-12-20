import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectSizesDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Small</Label>
        <NativeSelect size="sm">
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Default</Label>
        <NativeSelect>
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Large</Label>
        <NativeSelect size="lg">
          <option value="0">Article</option>
          <option value="1">Talk</option>
          <option value="12">Help</option>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

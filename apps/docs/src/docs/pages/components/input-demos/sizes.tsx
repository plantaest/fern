import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function InputSizesDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Small</Label>
        <Input size="sm" defaultValue="Wikipedia" />
      </Field>
      <Field>
        <Label>Default</Label>
        <Input defaultValue="Wikipedia" />
      </Field>
      <Field>
        <Label>Large</Label>
        <Input size="lg" defaultValue="Wikipedia" />
      </Field>
    </FieldGroup>
  );
}

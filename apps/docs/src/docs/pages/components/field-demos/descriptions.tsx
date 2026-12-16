import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldDescriptionsDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Edit summary</Label>
      <FieldDescription>
        <bdi>Explain what you changed and why.</bdi>
      </FieldDescription>
      <Input maxlength={500} />
      <FieldDescription>
        <bdi>Maximum 500 characters.</bdi>
      </FieldDescription>
    </Field>
  );
}

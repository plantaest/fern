import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldOrientationDemo() {
  return (
    <FieldGroup class="w-full max-w-md">
      <Field>
        <Label>Page title</Label>
        <Input defaultValue="Hanoi" />
      </Field>
      <Field orientation="horizontal">
        <Label>Page title</Label>
        <Input defaultValue="Hanoi" />
      </Field>
    </FieldGroup>
  );
}

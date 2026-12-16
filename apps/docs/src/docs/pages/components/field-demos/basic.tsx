import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldBasicDemo() {
  return (
    <Field class="w-full max-w-xs">
      <Label>Page title</Label>
      <Input defaultValue="Hanoi" />
    </Field>
  );
}

import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function InputNumberDemo() {
  return (
    <Field class="w-52 max-w-full">
      <Label>Results per page</Label>
      <Input type="number" min={10} max={100} step={10} defaultValue={20} />
    </Field>
  );
}

import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldDisabledDemo() {
  return (
    <Field disabled class="w-full max-w-xs">
      <Label>Namespace</Label>
      <Input defaultValue="Article" />
      <FieldDescription>
        <bdi>Only articles are included in this search.</bdi>
      </FieldDescription>
    </Field>
  );
}

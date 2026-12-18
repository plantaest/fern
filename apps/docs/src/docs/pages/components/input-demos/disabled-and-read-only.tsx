import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function InputDisabledAndReadOnlyDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field disabled>
        <Label>Disabled</Label>
        <Input defaultValue="Talk:Wikipedia" />
      </Field>
      <Field>
        <Label>Read-only</Label>
        <Input defaultValue="Talk:Wikipedia" readonly />
      </Field>
    </FieldGroup>
  );
}

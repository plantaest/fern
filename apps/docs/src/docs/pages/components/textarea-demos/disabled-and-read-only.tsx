import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function TextareaDisabledAndReadOnlyDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field disabled>
        <Label>Disabled</Label>
        <Textarea defaultValue="Review pending." />
      </Field>
      <Field>
        <Label>Read-only</Label>
        <Textarea defaultValue="Review pending." readonly />
      </Field>
    </FieldGroup>
  );
}

import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function TextareaResizeDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>No resizing</Label>
        <Textarea class="w-3/4 resize-none" />
      </Field>
      <Field>
        <Label>Horizontal only</Label>
        <Textarea class="w-3/4 min-w-32 resize-x" />
      </Field>
      <Field>
        <Label>Both directions</Label>
        <Textarea class="w-3/4 min-w-32 resize" />
      </Field>
    </FieldGroup>
  );
}

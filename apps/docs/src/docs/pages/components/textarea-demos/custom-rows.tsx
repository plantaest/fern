import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function TextareaCustomRowsDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Article draft</Label>
      <Textarea rows={6} placeholder="Write the opening paragraph…" />
    </Field>
  );
}

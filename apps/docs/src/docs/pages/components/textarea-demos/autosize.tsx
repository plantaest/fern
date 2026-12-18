import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function TextareaAutosizeDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Talk page reply</Label>
      <Textarea autosize rows={2} placeholder="Write a reply…" />
    </Field>
  );
}

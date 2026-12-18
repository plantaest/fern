import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';
import { createSignal } from 'solid-js';

export default function TextareaCharacterCounterDemo() {
  const [length, setLength] = createSignal(0);
  const limit = 200;

  return (
    <Field class="w-full max-w-sm">
      <Label>Review note</Label>
      <Textarea
        maxlength={limit}
        onInput={(event) => setLength(event.currentTarget.value.length)}
      />
      <FieldDescription class="flex justify-between gap-2">
        <bdi>Suggest one improvement.</bdi>
        <span dir="ltr">
          {length()} / {limit}
        </span>
      </FieldDescription>
    </Field>
  );
}

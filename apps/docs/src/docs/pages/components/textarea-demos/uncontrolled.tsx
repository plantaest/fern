import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';
import { createSignal } from 'solid-js';

export default function TextareaUncontrolledDemo() {
  const [note, setNote] = createSignal('');

  return (
    <form
      class="grid w-full max-w-sm gap-3 text-small"
      onSubmit={(event) => {
        event.preventDefault();
        setNote(String(new FormData(event.currentTarget).get('note')));
      }}
    >
      <Field>
        <Label>Review note</Label>
        <Textarea name="note" defaultValue="Check the publication date." required />
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Preview note
      </Button>
      <p role="status" class="whitespace-pre-wrap wrap-anywhere">
        {note()}
      </p>
    </form>
  );
}

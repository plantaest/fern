import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';
import { createSignal } from 'solid-js';

export default function TextareaControlledDemo() {
  const [reply, setReply] = createSignal('Thanks for adding the source.');

  return (
    <Field class="w-full max-w-sm">
      <Label>Reply</Label>
      <Textarea value={reply()} onInput={(event) => setReply(event.currentTarget.value)} />
      <p class="whitespace-pre-wrap wrap-anywhere text-small text-content-subtle">{reply()}</p>
    </Field>
  );
}

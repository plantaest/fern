import { Button } from '@taxonlabs/fern/button';
import { Field, FieldMessage, type FieldStatus } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';
import { createSignal } from 'solid-js';

export default function TextareaValidationDemo() {
  const [status, setStatus] = createSignal<FieldStatus>('default');

  return (
    <form
      class="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const reply = String(new FormData(event.currentTarget).get('reply'));
        setStatus(reply.trim() ? 'success' : 'error');
      }}
    >
      <Field status={status()}>
        <Label>Reply</Label>
        <Textarea name="reply" autosize onInput={() => setStatus('default')} />
        <FieldMessage>
          <bdi>{status() === 'error' ? 'Enter a reply.' : 'Reply ready to post.'}</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Check reply
      </Button>
    </form>
  );
}

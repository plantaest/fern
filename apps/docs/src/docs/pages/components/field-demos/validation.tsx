import { Button } from '@taxonlabs/fern/button';
import { Field, FieldMessage, type FieldStatus } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function FieldValidationDemo() {
  const [status, setStatus] = createSignal<FieldStatus>('default');

  return (
    <form
      class="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const title = String(new FormData(event.currentTarget).get('title'));
        setStatus(title.trim() ? 'success' : 'error');
      }}
    >
      <Field status={status()}>
        <Label>Page title</Label>
        <Input name="title" onInput={() => setStatus('default')} />
        <FieldMessage>
          <bdi>{status() === 'error' ? 'Enter a page title.' : 'Title provided.'}</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Check title
      </Button>
    </form>
  );
}

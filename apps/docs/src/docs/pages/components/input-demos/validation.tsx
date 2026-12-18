import { Button } from '@taxonlabs/fern/button';
import { Field, FieldMessage, type FieldStatus } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function InputValidationDemo() {
  const [status, setStatus] = createSignal<FieldStatus>('default');

  return (
    <form
      class="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const url = new URL(String(new FormData(event.currentTarget).get('url')));
        setStatus(url.hostname === 'en.wikipedia.org' ? 'success' : 'error');
      }}
    >
      <Field status={status()}>
        <Label>Article URL</Label>
        <div class="flex gap-2">
          <Input
            class="flex-1"
            type="url"
            name="url"
            placeholder="https://en.wikipedia.org/wiki/Wikipedia"
            required
            onInput={() => setStatus('default')}
          />
          <Button type="submit" variant="surface">
            Check
          </Button>
        </div>
        <FieldMessage>
          <bdi>{status() === 'error' ? 'Use a URL from en.wikipedia.org.' : 'Link accepted.'}</bdi>
        </FieldMessage>
      </Field>
    </form>
  );
}

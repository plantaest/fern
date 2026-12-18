import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function InputUncontrolledDemo() {
  const [submitted, setSubmitted] = createSignal('');

  return (
    <form
      class="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const query = new FormData(event.currentTarget).get('query');
        setSubmitted(String(query ?? '').trim());
      }}
    >
      <div class="flex items-end gap-2">
        <Field class="flex-1">
          <Label>Page title</Label>
          <Input type="search" name="query" placeholder="e.g. Hanoi" required />
        </Field>
        <Button type="submit" variant="surface">
          Search
        </Button>
      </div>
      <p class="mt-2 text-small text-content-subtle" role="status">
        {submitted() ? `Search submitted for "${submitted()}".` : ''}
      </p>
    </form>
  );
}

import { Button } from '@taxonlabs/fern/button';
import { Input } from '@taxonlabs/fern/input';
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
        <label for="search-query" class="grid min-w-0 flex-1 gap-2 text-small">
          Page title
          <Input id="search-query" type="search" name="query" placeholder="e.g. Hanoi" required />
        </label>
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

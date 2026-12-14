import { Button } from '@taxonlabs/fern/button';
import { Input } from '@taxonlabs/fern/input';
import { createSignal } from 'solid-js';

export default function InputValidationDemo() {
  const [message, setMessage] = createSignal('');
  const [invalid, setInvalid] = createSignal(false);

  return (
    <form
      class="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const url = new URL(String(new FormData(event.currentTarget).get('url')));
        const accepted = url.hostname === 'en.wikipedia.org';
        setInvalid(!accepted);
        setMessage(accepted ? 'Link accepted.' : 'Use a URL from en.wikipedia.org.');
      }}
    >
      <div class="flex items-end gap-2">
        <label for="article-url" class="grid min-w-0 flex-1 gap-2 text-small">
          Article URL
          <Input
            id="article-url"
            type="url"
            name="url"
            placeholder="https://en.wikipedia.org/wiki/Wikipedia"
            required
            aria-invalid={invalid() || undefined}
            aria-describedby={invalid() ? 'article-url-message' : undefined}
            onInput={() => {
              setInvalid(false);
              setMessage('');
            }}
          />
        </label>
        <Button type="submit" variant="surface">
          Check
        </Button>
      </div>
      <p
        id="article-url-message"
        class={['mt-2 text-small', invalid() ? 'text-content-error' : 'text-content-subtle']}
        role="status"
      >
        {message()}
      </p>
    </form>
  );
}

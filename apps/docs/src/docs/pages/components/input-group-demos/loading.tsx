import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { Spinner } from '@taxonlabs/fern/spinner';
import { cdxIconSearch } from '@wikimedia/codex-icons';
import { createEffect, createSignal, Show } from 'solid-js';

export default function InputGroupLoadingDemo() {
  const [query, setQuery] = createSignal('');
  const [loading, setLoading] = createSignal(false);

  createEffect(query, (title) => {
    setLoading(Boolean(title));
    if (title) {
      const timer = setTimeout(() => setLoading(false), 1200);
      return () => clearTimeout(timer);
    }
  });

  return (
    <Field class="w-full max-w-sm">
      <Label>Look up a page</Label>
      <InputGroup>
        <Input
          placeholder="Page title"
          aria-busy={loading() ? 'true' : 'false'}
          onInput={(event) => setQuery(event.currentTarget.value)}
        />
        <InputGroupAddon align="inline-end">
          <Show when={loading()} fallback={<Icon icon={cdxIconSearch} />}>
            <Spinner class="text-content-progressive" aria-label="Looking up page" />
          </Show>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

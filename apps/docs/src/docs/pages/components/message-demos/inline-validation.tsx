import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { Message } from '@taxonlabs/fern/message';
import { createSignal, Show } from 'solid-js';

export default function MessageInlineValidationDemo() {
  const [title, setTitle] = createSignal('');
  const invalid = () => title().trim() === '';

  return (
    <Field class="w-full max-w-xs" status={invalid() ? 'error' : 'default'}>
      <Label>Article title</Label>
      <Input
        value={title()}
        aria-describedby={invalid() ? 'article-title-error' : undefined}
        onInput={(event) => setTitle(event.currentTarget.value)}
      />
      <Show when={invalid()}>
        <Message id="article-title-error" type="error" inline>
          <bdi dir="ltr">Enter an article title.</bdi>
        </Message>
      </Show>
    </Field>
  );
}

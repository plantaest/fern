import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function InputControlledDemo() {
  const [title, setTitle] = createSignal('Hanoi');

  return (
    <Field class="w-full max-w-xs">
      <Label>Page title</Label>
      <Input value={title()} onInput={(event) => setTitle(event.currentTarget.value)} />
      <p dir="ltr" class="text-small text-content-subtle wrap-anywhere">
        https://en.wikipedia.org/wiki/{encodeURIComponent(title().trim().replaceAll(' ', '_'))}
      </p>
    </Field>
  );
}

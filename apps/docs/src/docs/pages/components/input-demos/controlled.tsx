import { Input } from '@taxonlabs/fern/input';
import { createSignal } from 'solid-js';

export default function InputControlledDemo() {
  const [title, setTitle] = createSignal('Hanoi');

  return (
    <div class="grid w-full max-w-xs gap-2 text-small">
      <label for="page-title">Page title</label>
      <Input
        id="page-title"
        value={title()}
        onInput={(event) => setTitle(event.currentTarget.value)}
      />
      <p dir="ltr" class="text-content-subtle wrap-anywhere">
        https://en.wikipedia.org/wiki/{encodeURIComponent(title().trim().replaceAll(' ', '_'))}
      </p>
    </div>
  );
}

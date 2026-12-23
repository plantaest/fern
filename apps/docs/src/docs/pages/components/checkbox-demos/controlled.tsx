import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxControlledDemo() {
  const [hideMinor, setHideMinor] = createSignal(false);

  return (
    <div class="grid w-full max-w-48 gap-3">
      <Label>
        <Checkbox
          checked={hideMinor()}
          onChange={(event) => setHideMinor(event.currentTarget.checked)}
        />
        Hide minor edits
      </Label>
      <p role="status" class="text-small text-content-subtle">
        <bdi>{hideMinor() ? 'Showing 16 edits.' : 'Showing all 24 edits.'}</bdi>
      </p>
    </div>
  );
}

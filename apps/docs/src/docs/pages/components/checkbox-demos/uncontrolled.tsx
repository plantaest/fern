import { Button } from '@taxonlabs/fern/button';
import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxUncontrolledDemo() {
  const [watching, setWatching] = createSignal(true);

  return (
    <form
      class="grid w-full max-w-48 gap-3"
      onReset={() => setWatching(true)}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setWatching(data.has('watch'));
      }}
    >
      <Label>
        <Checkbox name="watch" defaultChecked />
        Watch this page
      </Label>
      <div class="flex gap-2">
        <Button type="submit" variant="surface">
          Save
        </Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
      </div>
      <p role="status" class="text-small text-content-subtle">
        <bdi>{watching() ? 'Watching this page.' : 'Not watching this page.'}</bdi>
      </p>
    </form>
  );
}

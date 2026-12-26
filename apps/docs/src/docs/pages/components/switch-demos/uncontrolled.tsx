import { Button } from '@taxonlabs/fern/button';
import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';
import { createSignal } from 'solid-js';

export default function SwitchUncontrolledDemo() {
  const [enabled, setEnabled] = createSignal(true);

  return (
    <form
      class="grid w-full max-w-48 gap-3"
      onReset={() => setEnabled(true)}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setEnabled(data.has('autosave'));
      }}
    >
      <Label>
        <Switch name="autosave" defaultChecked />
        Autosave drafts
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
        <bdi>Saved setting: {enabled() ? 'On' : 'Off'}</bdi>
      </p>
    </form>
  );
}

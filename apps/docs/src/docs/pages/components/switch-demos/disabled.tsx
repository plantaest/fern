import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';

export default function SwitchDisabledDemo() {
  return (
    <div class="grid gap-3">
      <Label>
        <Switch disabled />
        Anonymous editing
      </Label>
      <Label>
        <Switch disabled defaultChecked />
        Spam protection
      </Label>
    </div>
  );
}

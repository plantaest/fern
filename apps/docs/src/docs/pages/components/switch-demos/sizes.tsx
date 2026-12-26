import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';

export default function SwitchSizesDemo() {
  return (
    <div class="grid gap-3">
      <Label>
        <Switch size="sm" defaultChecked />
        Small
      </Label>
      <Label>
        <Switch defaultChecked />
        Default
      </Label>
      <Label>
        <Switch size="lg" defaultChecked />
        Large
      </Label>
    </div>
  );
}

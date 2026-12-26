import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';

export default function SwitchLabelPlacementDemo() {
  return (
    <div class="grid w-full max-w-xs gap-3">
      <Label>
        <Switch defaultChecked />
        Line numbers
      </Label>
      <Label>
        <span>Syntax highlighting</span>
        <Switch defaultChecked />
      </Label>
      <Label>
        <span>Wrap long lines</span>
        <Switch class="ms-auto" defaultChecked />
      </Label>
    </div>
  );
}

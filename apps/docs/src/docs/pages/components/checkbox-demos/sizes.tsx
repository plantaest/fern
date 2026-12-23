import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxSizesDemo() {
  return (
    <div class="grid gap-3">
      <Label>
        <Checkbox size="sm" defaultChecked />
        Small
      </Label>
      <Label>
        <Checkbox defaultChecked />
        Default
      </Label>
    </div>
  );
}

import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxVariantsDemo() {
  return (
    <div class="grid gap-3">
      <Label>
        <Checkbox defaultChecked />
        Default
      </Label>
      <Label>
        <Checkbox variant="soft" defaultChecked />
        Soft
      </Label>
    </div>
  );
}

import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxDisabledDemo() {
  return (
    <div class="grid gap-3">
      <Label>
        <Checkbox disabled />
        Allow anonymous edits
      </Label>
      <Label>
        <Checkbox disabled defaultChecked />
        Require a citation
      </Label>
    </div>
  );
}

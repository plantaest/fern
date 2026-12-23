import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxLongLabelDemo() {
  return (
    <Label class="max-w-xs">
      <Checkbox />
      Email me when another editor replies to a discussion on my talk page
    </Label>
  );
}

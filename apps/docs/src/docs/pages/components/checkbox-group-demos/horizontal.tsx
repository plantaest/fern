import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupHorizontalDemo() {
  return (
    <CheckboxGroup aria-label="Edit types" class="flex flex-wrap gap-x-4 gap-y-2">
      <Label>
        <Checkbox value="minor" />
        Minor edits
      </Label>
      <Label>
        <Checkbox value="bot" />
        Bot edits
      </Label>
      <Label>
        <Checkbox value="new" />
        New pages
      </Label>
    </CheckboxGroup>
  );
}

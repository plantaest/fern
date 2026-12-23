import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupDisabledItemDemo() {
  return (
    <CheckboxGroup aria-label="Editing permissions" defaultValue={['read']}>
      <Label>
        <Checkbox value="read" />
        Read
      </Label>
      <Label>
        <Checkbox value="edit" />
        Edit
      </Label>
      <Label>
        <Checkbox value="protect" disabled />
        Protect pages
      </Label>
    </CheckboxGroup>
  );
}

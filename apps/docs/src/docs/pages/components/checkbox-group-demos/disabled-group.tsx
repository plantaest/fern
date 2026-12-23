import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupDisabledGroupDemo() {
  return (
    <CheckboxGroup aria-label="Export formats" disabled defaultValue={['html']}>
      <Label>
        <Checkbox value="html" />
        HTML
      </Label>
      <Label>
        <Checkbox value="pdf" />
        PDF
      </Label>
    </CheckboxGroup>
  );
}

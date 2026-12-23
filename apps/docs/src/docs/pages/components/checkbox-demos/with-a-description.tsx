import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxWithADescriptionDemo() {
  return (
    <Field>
      <Label>
        <Checkbox />
        Watch this page
      </Label>
      <FieldDescription>
        <bdi>Changes will appear on your watchlist.</bdi>
      </FieldDescription>
    </Field>
  );
}

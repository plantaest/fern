import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';

export default function FieldCheckboxDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>
        <Checkbox />
        This is a minor edit
      </Label>
      <FieldDescription>
        <bdi>Use this for changes like fixing a typo.</bdi>
      </FieldDescription>
    </Field>
  );
}

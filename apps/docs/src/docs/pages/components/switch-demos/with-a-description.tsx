import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';

export default function SwitchWithADescriptionDemo() {
  return (
    <Field class="w-full max-w-xs">
      <Label>
        <Switch />
        Group changes to the same page in recent changes
      </Label>
      <FieldDescription>
        <bdi>Expand a group to see individual edits.</bdi>
      </FieldDescription>
    </Field>
  );
}

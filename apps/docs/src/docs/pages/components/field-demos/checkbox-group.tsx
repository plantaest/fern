import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';

export default function FieldCheckboxGroupDemo() {
  return (
    <Field as={Fieldset} class="w-full max-w-sm">
      <FieldsetLegend variant="label">Email notifications</FieldsetLegend>
      <FieldDescription>
        <bdi>Choose which events trigger an email.</bdi>
      </FieldDescription>
      <CheckboxGroup>
        <Label>
          <Checkbox value="mentions" />
          Mentions
        </Label>
        <Label>
          <Checkbox value="replies" />
          Replies
        </Label>
        <Label>
          <Checkbox value="thanks" />
          Thanks
        </Label>
      </CheckboxGroup>
    </Field>
  );
}

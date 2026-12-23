import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupWithADescriptionDemo() {
  return (
    <Field as={Fieldset} class="w-full max-w-fit">
      <FieldsetLegend variant="label">Notifications</FieldsetLegend>
      <FieldDescription>
        <bdi>Choose which events trigger an email.</bdi>
      </FieldDescription>
      <CheckboxGroup>
        <Field>
          <Label>
            <Checkbox value="mentions" />
            Mentions
          </Label>
          <FieldDescription>
            <bdi>Someone links to your username.</bdi>
          </FieldDescription>
        </Field>
        <Label>
          <Checkbox value="replies" />
          Replies
        </Label>
      </CheckboxGroup>
    </Field>
  );
}

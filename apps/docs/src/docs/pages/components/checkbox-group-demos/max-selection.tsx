import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupMaxSelectionDemo() {
  return (
    <Field as={Fieldset}>
      <FieldsetLegend variant="label">Namespaces</FieldsetLegend>
      <FieldDescription>
        <bdi>Choose up to two namespaces.</bdi>
      </FieldDescription>
      <CheckboxGroup maxSelectedValues={2}>
        <Label>
          <Checkbox value="article" />
          Article
        </Label>
        <Label>
          <Checkbox value="talk" />
          Talk
        </Label>
        <Label>
          <Checkbox value="user" />
          User
        </Label>
      </CheckboxGroup>
    </Field>
  );
}

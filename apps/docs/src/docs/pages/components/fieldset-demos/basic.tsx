import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldsetBasicDemo() {
  return (
    <Fieldset class="w-full max-w-xs">
      <FieldsetLegend>Revision date range</FieldsetLegend>
      <FieldGroup>
        <Field>
          <Label>From</Label>
          <Input type="date" name="from" />
        </Field>
        <Field>
          <Label>To</Label>
          <Input type="date" name="to" />
        </Field>
      </FieldGroup>
    </Fieldset>
  );
}

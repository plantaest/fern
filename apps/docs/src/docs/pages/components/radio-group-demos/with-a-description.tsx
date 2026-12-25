import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';

export default function RadioGroupWithADescriptionDemo() {
  return (
    <Field as={Fieldset} class="w-full max-w-sm">
      <FieldsetLegend variant="label">Email notifications</FieldsetLegend>
      <FieldDescription>
        <bdi>Choose how often to receive updates.</bdi>
      </FieldDescription>
      <RadioGroup defaultValue="daily">
        <Field>
          <Label>
            <Radio value="immediate" />
            Send an email for each change to a page on my watchlist
          </Label>
          <FieldDescription>
            <bdi>Busy pages may generate many emails.</bdi>
          </FieldDescription>
        </Field>
        <Label>
          <Radio value="daily" />
          Daily digest
        </Label>
        <Label>
          <Radio value="none" />
          Never
        </Label>
      </RadioGroup>
    </Field>
  );
}

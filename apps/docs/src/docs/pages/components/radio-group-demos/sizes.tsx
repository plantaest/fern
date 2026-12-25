import { Field } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';

export default function RadioGroupSizesDemo() {
  return (
    <div class="flex flex-wrap gap-6">
      <Field as={Fieldset}>
        <FieldsetLegend variant="label">Small</FieldsetLegend>
        <RadioGroup size="sm" defaultValue="article">
          <Label>
            <Radio value="article" />
            Article
          </Label>
          <Label>
            <Radio value="talk" />
            Talk
          </Label>
        </RadioGroup>
      </Field>
      <Field as={Fieldset}>
        <FieldsetLegend variant="label">Default</FieldsetLegend>
        <RadioGroup size="default" defaultValue="article">
          <Label>
            <Radio value="article" />
            Article
          </Label>
          <Label>
            <Radio value="talk" />
            Talk
          </Label>
        </RadioGroup>
      </Field>
    </div>
  );
}

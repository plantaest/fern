import { Button } from '@taxonlabs/fern/button';
import { Field, FieldDescription, FieldGroup } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Input } from '@taxonlabs/fern/input';
import { Label, LabelOptional } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function FieldsetDisabledDemo() {
  const [disabled, setDisabled] = createSignal(true);

  return (
    <div class="grid w-full max-w-sm gap-4">
      <Button
        variant="surface"
        class="justify-self-start"
        onClick={() => setDisabled((current) => !current)}
      >
        {disabled() ? 'Enable filters' : 'Disable filters'}
      </Button>
      <Fieldset disabled={disabled()}>
        <FieldsetLegend>Advanced search filters</FieldsetLegend>
        <FieldGroup>
          <Field>
            <Label>Exact phrase</Label>
            <Input defaultValue="Old Quarter" />
          </Field>
          <Field>
            <Label>
              Exclude words <LabelOptional />
            </Label>
            <Input />
            <FieldDescription>
              <bdi>Separate words with spaces.</bdi>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Fieldset>
    </div>
  );
}

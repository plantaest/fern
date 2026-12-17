import { Field, FieldDescription, FieldGroup } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldsetWithADescriptionDemo() {
  return (
    <Fieldset aria-describedby="coordinates-help" class="w-full max-w-lg">
      <FieldsetLegend>Location coordinates</FieldsetLegend>
      <FieldDescription id="coordinates-help">
        <bdi>Enter both coordinates in decimal degrees.</bdi>
      </FieldDescription>
      <FieldGroup>
        <Field orientation="responsive">
          <Label>Latitude</Label>
          <Input type="number" min={-90} max={90} step="any" />
        </Field>
        <Field orientation="responsive">
          <Label>Longitude</Label>
          <Input type="number" min={-180} max={180} step="any" />
        </Field>
      </FieldGroup>
    </Fieldset>
  );
}

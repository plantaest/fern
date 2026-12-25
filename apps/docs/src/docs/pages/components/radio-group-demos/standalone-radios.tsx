import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { Radio } from '@taxonlabs/fern/radio-group';

export default function RadioGroupStandaloneRadiosDemo() {
  return (
    <Fieldset class="gap-2">
      <FieldsetLegend variant="label">Sort by</FieldsetLegend>
      <Label>
        <Radio name="sort" value="recent" defaultChecked />
        Most recent
      </Label>
      <Label>
        <Radio name="sort" value="oldest" />
        Oldest first
      </Label>
    </Fieldset>
  );
}

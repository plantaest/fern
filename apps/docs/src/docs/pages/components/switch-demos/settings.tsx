import { Field, FieldDescription, FieldGroup } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';

export default function SwitchSettingsDemo() {
  return (
    <Fieldset class="w-full max-w-sm">
      <FieldsetLegend>Notifications</FieldsetLegend>
      <FieldGroup>
        <Field>
          <Label>
            <span>Mentions</span>
            <Switch class="ms-auto" defaultChecked />
          </Label>
          <FieldDescription>
            <bdi>Someone mentions you in a discussion.</bdi>
          </FieldDescription>
        </Field>
        <Field>
          <Label>
            <span>Talk page messages</span>
            <Switch class="ms-auto" defaultChecked />
          </Label>
          <FieldDescription>
            <bdi>Someone leaves a message on your talk page.</bdi>
          </FieldDescription>
        </Field>
        <Field>
          <Label>
            <span>Thanks</span>
            <Switch class="ms-auto" />
          </Label>
          <FieldDescription>
            <bdi>Someone thanks you for an edit.</bdi>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </Fieldset>
  );
}

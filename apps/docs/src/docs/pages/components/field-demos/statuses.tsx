import { Field, FieldGroup, FieldMessage } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldStatusesDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field status="error">
        <Label>Page title</Label>
        <Input defaultValue="Hanoi [city]" />
        <FieldMessage>
          <bdi>Remove the square brackets.</bdi>
        </FieldMessage>
      </Field>
      <Field status="warning">
        <Label>New title</Label>
        <Input defaultValue="Hanoi City" />
        <FieldMessage>
          <bdi>A similar page already exists.</bdi>
        </FieldMessage>
      </Field>
      <Field status="success">
        <Label>Username</Label>
        <Input defaultValue="MapleEditor" />
        <FieldMessage>
          <bdi>This username is available.</bdi>
        </FieldMessage>
      </Field>
    </FieldGroup>
  );
}

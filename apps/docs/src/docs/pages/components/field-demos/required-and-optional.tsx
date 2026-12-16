import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label, LabelOptional, LabelRequired } from '@taxonlabs/fern/label';

export default function FieldRequiredAndOptionalDemo() {
  return (
    <FieldGroup class="w-full max-w-xs">
      <Field>
        <Label>
          New title <LabelRequired />
        </Label>
        <Input required />
      </Field>
      <Field>
        <Label>
          Reason <LabelOptional />
        </Label>
        <Input />
      </Field>
    </FieldGroup>
  );
}

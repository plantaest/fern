import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function InputVariantsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>
          Page title <code>outline</code>
        </Label>
        <Input defaultValue="Wikipedia" />
      </Field>
      <Field>
        <Label>
          Page title <code>soft</code>
        </Label>
        <Input variant="soft" defaultValue="Wikipedia" />
      </Field>
      <Field>
        <Label>
          Page title <code>ghost</code>
        </Label>
        <Input variant="ghost" defaultValue="Wikipedia" />
      </Field>
    </FieldGroup>
  );
}

import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function TextareaVariantsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>
          Note <code>outline</code>
        </Label>
        <Textarea defaultValue="Check sources." />
      </Field>
      <Field>
        <Label>
          Note <code>soft</code>
        </Label>
        <Textarea variant="soft" defaultValue="Check sources." />
      </Field>
      <Field>
        <Label>
          Note <code>ghost</code>
        </Label>
        <Textarea variant="ghost" defaultValue="Check sources." />
      </Field>
    </FieldGroup>
  );
}

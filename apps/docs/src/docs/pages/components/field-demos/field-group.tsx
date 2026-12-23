import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Field, FieldDescription, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function FieldGroupDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Page title</Label>
        <Input defaultValue="Hanoi" />
      </Field>
      <Field>
        <Label>Namespace</Label>
        <NativeSelect>
          <option>Article</option>
          <option>Talk</option>
          <option>User</option>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Edit summary</Label>
        <Textarea placeholder="Describe your changes" />
      </Field>
      <Field>
        <Label>
          <Checkbox defaultChecked />
          Watch this page
        </Label>
        <FieldDescription>
          <bdi>Changes will appear on your watchlist.</bdi>
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
}

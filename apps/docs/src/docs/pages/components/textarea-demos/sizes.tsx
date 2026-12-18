import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';

export default function TextareaSizesDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Small</Label>
        <Textarea size="sm" defaultValue="Add a source." />
      </Field>
      <Field>
        <Label>Default</Label>
        <Textarea defaultValue="Add a source." />
      </Field>
      <Field>
        <Label>Large</Label>
        <Textarea size="lg" defaultValue="Add a source." />
      </Field>
    </FieldGroup>
  );
}

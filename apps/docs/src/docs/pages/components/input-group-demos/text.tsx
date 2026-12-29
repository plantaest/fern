import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';

export default function InputGroupTextDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Website</Label>
        <InputGroup dir="ltr">
          <InputGroupAddon>https://</InputGroupAddon>
          <Input placeholder="example.org" />
        </InputGroup>
      </Field>
      <Field>
        <Label>Thumbnail width (pixels)</Label>
        <InputGroup>
          <Input type="number" min={1} defaultValue="320" />
          <InputGroupAddon align="inline-end" aria-hidden="true">
            px
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Wikipedia language code</Label>
        <InputGroup dir="ltr">
          <InputGroupAddon>https://</InputGroupAddon>
          <Input defaultValue="vi" spellcheck={false} />
          <InputGroupAddon align="inline-end">.wikipedia.org</InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

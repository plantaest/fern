import { Button } from '@taxonlabs/fern/button';
import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';

export default function InputGroupDisabledAndReadOnlyDemo() {
  let link: HTMLInputElement | undefined;

  return (
    <FieldGroup class="w-full max-w-sm">
      <Field disabled>
        <Label>Page title</Label>
        <InputGroup>
          <Input defaultValue="Wikipedia" />
          <InputGroupAddon align="inline-end">
            <Button disabled size="sm" variant="ghost">
              Rename
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Permanent link</Label>
        <InputGroup>
          <Input ref={link} readonly defaultValue="https://en.wikipedia.org/wiki/Wikipedia" />
          <InputGroupAddon align="inline-end">
            <Button size="sm" variant="ghost" onClick={() => link?.select()}>
              Select
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

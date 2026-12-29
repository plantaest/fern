import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';

export default function InputGroupCustomizationDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>User talk page</Label>
        <InputGroup>
          <InputGroupAddon class="self-stretch rounded-s-base border-e border-line-subtle bg-surface-neutral-subtle px-2">
            <bdi>User talk:</bdi>
          </InputGroupAddon>
          <Input placeholder="Username" />
        </InputGroup>
      </Field>
      <Field>
        <Label>Thumbnail width (pixels)</Label>
        <InputGroup>
          <Input type="number" min={1} defaultValue="320" />
          <InputGroupAddon
            align="inline-end"
            aria-hidden="true"
            class="self-stretch rounded-e-base border-s border-line-subtle bg-surface-neutral-subtle px-2"
          >
            px
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Wikipedia language code</Label>
        <InputGroup dir="ltr">
          <InputGroupAddon class="self-stretch rounded-s-base border-e border-line-subtle bg-surface-neutral-subtle px-2">
            https://
          </InputGroupAddon>
          <Input defaultValue="vi" spellcheck={false} />
          <InputGroupAddon
            align="inline-end"
            class="self-stretch rounded-e-base border-s border-line-subtle bg-surface-neutral-subtle px-2"
          >
            .wikipedia.org
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

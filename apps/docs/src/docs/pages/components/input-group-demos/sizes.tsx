import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconSearch } from '@wikimedia/codex-icons';

export default function InputGroupSizesDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Small</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input size="sm" placeholder="Search articles" />
        </InputGroup>
      </Field>
      <Field>
        <Label>Default</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input placeholder="Search articles" />
        </InputGroup>
      </Field>
      <Field>
        <Label>Large</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input size="lg" placeholder="Search articles" />
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

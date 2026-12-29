import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconSearch } from '@wikimedia/codex-icons';

export default function InputGroupVariantsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Outline</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input placeholder="Search articles" />
        </InputGroup>
      </Field>
      <Field>
        <Label>Soft</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input variant="soft" placeholder="Search articles" />
        </InputGroup>
      </Field>
      <Field>
        <Label>Ghost</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input variant="ghost" placeholder="Search articles" />
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

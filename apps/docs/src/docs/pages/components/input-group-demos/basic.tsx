import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconSearch } from '@wikimedia/codex-icons';

export default function InputGroupBasicDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Search Wikipedia</Label>
      <InputGroup>
        <InputGroupAddon>
          <Icon icon={cdxIconSearch} />
        </InputGroupAddon>
        <Input placeholder="Article title" />
      </InputGroup>
    </Field>
  );
}

import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Kbd } from '@taxonlabs/fern/kbd';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconSearch } from '@wikimedia/codex-icons';

export default function InputGroupKeyboardShortcutDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Find on page</Label>
      <InputGroup>
        <InputGroupAddon>
          <Icon icon={cdxIconSearch} />
        </InputGroupAddon>
        <Input type="search" placeholder="Find text" />
        <InputGroupAddon align="inline-end">
          <Kbd variant="soft" size="sm">
            Esc
          </Kbd>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

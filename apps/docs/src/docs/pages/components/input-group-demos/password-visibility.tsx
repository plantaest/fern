import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconEye, cdxIconEyeClosed } from '@wikimedia/codex-icons';
import { createSignal } from 'solid-js';

export default function InputGroupPasswordVisibilityDemo() {
  const [visible, setVisible] = createSignal(false);

  return (
    <Field class="w-full max-w-sm">
      <Label>Password</Label>
      <InputGroup>
        <Input
          type={visible() ? 'text' : 'password'}
          autocomplete="off"
          placeholder="Enter a sample password"
        />
        <InputGroupAddon align="inline-end">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={visible() ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible())}
          >
            <Icon icon={visible() ? cdxIconEyeClosed : cdxIconEye} />
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

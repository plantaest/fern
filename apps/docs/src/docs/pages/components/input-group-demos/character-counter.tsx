import { Field } from '@taxonlabs/fern/field';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { Textarea } from '@taxonlabs/fern/textarea';
import { createSignal } from 'solid-js';

export default function InputGroupCharacterCounterDemo() {
  const [length, setLength] = createSignal(0);
  const limit = 200;

  return (
    <Field class="w-full max-w-sm">
      <Label>Edit summary</Label>
      <InputGroup>
        <Textarea
          maxlength={limit}
          rows={2}
          placeholder="What did you change?"
          onInput={(event) => setLength(event.currentTarget.value.length)}
        />
        <InputGroupAddon align="block-end" class="justify-end text-xs">
          <span dir="ltr">
            {length()} / {limit}
          </span>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

import { Button } from '@taxonlabs/fern/button';
import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Field, FieldMessage } from '@taxonlabs/fern/field';
import { Label, LabelRequired } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxValidationDemo() {
  const [invalid, setInvalid] = createSignal(false);

  return (
    <form
      class="grid w-full max-w-xs gap-3"
      novalidate
      onSubmit={(event) => {
        event.preventDefault();
        setInvalid(!event.currentTarget.checkValidity());
      }}
    >
      <Field status={invalid() ? 'error' : 'default'}>
        <Label>
          <Checkbox required onChange={() => setInvalid(false)} />
          <span>
            I have reviewed the edit <LabelRequired />
          </span>
        </Label>
        <FieldMessage>
          <bdi>Confirm that you have reviewed the edit.</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Publish
      </Button>
    </form>
  );
}

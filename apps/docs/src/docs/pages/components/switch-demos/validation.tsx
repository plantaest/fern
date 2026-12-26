import { Button } from '@taxonlabs/fern/button';
import { Field, FieldMessage } from '@taxonlabs/fern/field';
import { Label, LabelRequired } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';
import { createSignal } from 'solid-js';

export default function SwitchValidationDemo() {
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
          <Switch required onChange={() => setInvalid(false)} />
          <span>
            Email notifications <LabelRequired />
          </span>
        </Label>
        <FieldMessage>
          <bdi>Turn on email notifications to receive the weekly digest.</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Subscribe to digest
      </Button>
    </form>
  );
}

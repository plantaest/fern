import { Button } from '@taxonlabs/fern/button';
import { Field, FieldMessage, type FieldStatus } from '@taxonlabs/fern/field';
import { Label, LabelRequired } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createSignal } from 'solid-js';

export default function NativeSelectValidationDemo() {
  const [status, setStatus] = createSignal<FieldStatus>('default');

  return (
    <form
      class="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus('success');
      }}
    >
      <Field status={status()}>
        <Label>
          License <LabelRequired />
        </Label>
        <NativeSelect
          name="license"
          placeholder="Select a license"
          required
          onInvalid={(event) => {
            event.preventDefault();
            event.currentTarget.focus();
            setStatus('error');
          }}
          onChange={() => setStatus('default')}
        >
          <option>CC BY 4.0</option>
          <option>CC BY-SA 4.0</option>
          <option>CC0</option>
        </NativeSelect>
        <FieldMessage>
          <bdi>{status() === 'error' ? 'Choose a license.' : 'License selected.'}</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Check license
      </Button>
    </form>
  );
}

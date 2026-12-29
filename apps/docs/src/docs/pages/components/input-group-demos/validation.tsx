import { Button } from '@taxonlabs/fern/button';
import { Field, FieldDescription, FieldMessage, type FieldStatus } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function InputGroupValidationDemo() {
  const [status, setStatus] = createSignal<FieldStatus>('default');

  return (
    <form
      class="w-full max-w-sm"
      novalidate
      onSubmit={(event) => {
        event.preventDefault();
        setStatus(event.currentTarget.checkValidity() ? 'success' : 'error');
      }}
    >
      <Field status={status()}>
        <Label>Revision ID</Label>
        <FieldDescription>
          <bdi>Use the number after oldid= in the revision URL.</bdi>
        </FieldDescription>
        <InputGroup>
          <InputGroupAddon aria-hidden="true">#</InputGroupAddon>
          <Input type="number" min={1} required onInput={() => setStatus('default')} />
          <InputGroupAddon align="inline-end">
            <Button type="submit" action="progressive" size="sm">
              Check
            </Button>
          </InputGroupAddon>
        </InputGroup>
        <FieldMessage>
          <bdi>
            {status() === 'success'
              ? 'The revision ID format is valid.'
              : 'Enter a positive whole number.'}
          </bdi>
        </FieldMessage>
      </Field>
    </form>
  );
}

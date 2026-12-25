import { Button } from '@taxonlabs/fern/button';
import { Field, FieldMessage } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label, LabelRequired } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';
import { createSignal } from 'solid-js';

export default function RadioGroupValidationDemo() {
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
      <Field as={Fieldset} status={invalid() ? 'error' : 'default'}>
        <FieldsetLegend variant="label">
          License <LabelRequired />
        </FieldsetLegend>
        <RadioGroup name="license" required onChange={() => setInvalid(false)}>
          <Label>
            <Radio value="by" />
            CC BY 4.0
          </Label>
          <Label>
            <Radio value="by-sa" />
            CC BY-SA 4.0
          </Label>
        </RadioGroup>
        <FieldMessage>
          <bdi>Choose a license.</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Continue
      </Button>
    </form>
  );
}

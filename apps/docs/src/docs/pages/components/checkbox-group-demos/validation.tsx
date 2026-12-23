import { Button } from '@taxonlabs/fern/button';
import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field, FieldMessage } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label, LabelRequired } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxGroupValidationDemo() {
  const [invalid, setInvalid] = createSignal(false);

  return (
    <form
      class="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setInvalid(!new FormData(event.currentTarget).has('namespaces'));
      }}
    >
      <Field as={Fieldset} status={invalid() ? 'error' : 'default'}>
        <FieldsetLegend variant="label">
          Namespaces <LabelRequired />
        </FieldsetLegend>
        <CheckboxGroup
          name="namespaces"
          onChange={(values) => {
            if (values.length) {
              setInvalid(false);
            }
          }}
        >
          <Label>
            <Checkbox value="article" />
            Article
          </Label>
          <Label>
            <Checkbox value="talk" />
            Talk
          </Label>
          <Label>
            <Checkbox value="user" />
            User
          </Label>
        </CheckboxGroup>
        <FieldMessage>
          <bdi>Choose at least one namespace.</bdi>
        </FieldMessage>
      </Field>
      <Button type="submit" variant="surface" class="justify-self-start">
        Search
      </Button>
    </form>
  );
}

import { Button } from '@taxonlabs/fern/button';
import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field, FieldMessage } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxGroupWithCustomInputDemo() {
  const [values, setValues] = createSignal<string[]>([]);
  const [invalid, setInvalid] = createSignal(false);
  const [submitted, setSubmitted] = createSignal<FormData>();

  return (
    <form
      class="grid w-full max-w-sm gap-3"
      novalidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!event.currentTarget.checkValidity()) {
          setInvalid(true);
          return;
        }
        setSubmitted(new FormData(event.currentTarget));
      }}
      onReset={() => {
        setValues([]);
        setInvalid(false);
        setSubmitted(undefined);
      }}
    >
      <Field as={Fieldset}>
        <FieldsetLegend variant="label">Reasons for editing</FieldsetLegend>
        <CheckboxGroup
          name="reasons"
          value={values()}
          onChange={(next) => {
            setValues(next);
            if (!next.includes('other')) {
              setInvalid(false);
            }
          }}
        >
          <Label>
            <Checkbox value="typo" />
            Fix a typo
          </Label>
          <Label>
            <Checkbox value="citation" />
            Add a citation
          </Label>
          <div class="grid gap-2">
            <Label>
              <Checkbox value="other" />
              Other
            </Label>
            <Field class="ms-7" status={invalid() ? 'error' : 'default'}>
              <Input
                name="otherReason"
                required
                aria-label="Other reason"
                placeholder="Describe your reason"
                disabled={!values().includes('other')}
                onInput={(event) => {
                  if (event.currentTarget.validity.valid) {
                    setInvalid(false);
                  }
                }}
              />
              <FieldMessage>
                <bdi>Please specify another reason.</bdi>
              </FieldMessage>
            </Field>
          </div>
        </CheckboxGroup>
      </Field>
      <div class="flex gap-2">
        <Button type="submit" variant="surface">
          Apply
        </Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
      </div>
      <p
        role="status"
        class="grid gap-1 text-small text-content-subtle wrap-anywhere rtl:text-right"
      >
        <bdi>Reasons: {submitted()?.getAll('reasons').join(', ') || 'None'}</bdi>
        <bdi>
          Other reason: <bdi>{submitted()?.get('otherReason')?.toString() ?? 'Not submitted'}</bdi>
        </bdi>
      </p>
    </form>
  );
}

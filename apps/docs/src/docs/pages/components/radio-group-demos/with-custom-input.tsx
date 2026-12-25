import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';
import { createSignal } from 'solid-js';

export default function RadioGroupWithCustomInputDemo() {
  const [reason, setReason] = createSignal('typo');
  const [submitted, setSubmitted] = createSignal('None');

  return (
    <form
      class="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(String(data.get('otherReason') ?? data.get('reason')));
      }}
      onReset={() => {
        setReason('typo');
        setSubmitted('None');
      }}
    >
      <Field as={Fieldset}>
        <FieldsetLegend variant="label">Reason for editing</FieldsetLegend>
        <RadioGroup name="reason" value={reason()} onChange={setReason}>
          <Label>
            <Radio value="typo" />
            Fix a typo
          </Label>
          <Label>
            <Radio value="citation" />
            Add a citation
          </Label>
          <Label>
            <Radio value="other" />
            Other
          </Label>
          <Input
            class="ms-7"
            name="otherReason"
            required
            aria-label="Other reason"
            placeholder="Describe your reason"
            disabled={reason() !== 'other'}
          />
        </RadioGroup>
      </Field>
      <div class="flex gap-2">
        <Button type="submit" variant="surface">
          Apply
        </Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
      </div>
      <p role="status" class="text-small text-content-subtle wrap-anywhere">
        <bdi>
          Submitted: <bdi>{submitted()}</bdi>
        </bdi>
      </p>
    </form>
  );
}

import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';
import { createSignal } from 'solid-js';

export default function RadioGroupUncontrolledDemo() {
  const initial = 'article';
  const [applied, setApplied] = createSignal(initial);

  return (
    <form
      class="grid w-full max-w-xs gap-3"
      onReset={() => setApplied(initial)}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setApplied(data.get('namespace')?.toString() ?? 'None');
      }}
    >
      <Field as={Fieldset}>
        <FieldsetLegend variant="label">Search namespace</FieldsetLegend>
        <RadioGroup name="namespace" defaultValue={initial}>
          <Label>
            <Radio value="article" />
            Article
          </Label>
          <Label>
            <Radio value="talk" />
            Talk
          </Label>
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
      <p role="status" class="text-small text-content-subtle">
        <bdi>Applied: {applied()}</bdi>
      </p>
    </form>
  );
}

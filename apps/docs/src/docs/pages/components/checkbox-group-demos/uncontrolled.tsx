import { Button } from '@taxonlabs/fern/button';
import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxGroupUncontrolledDemo() {
  const initial = ['article'];
  const [applied, setApplied] = createSignal(initial.join(', '));

  return (
    <form
      class="grid w-full max-w-xs gap-3"
      onReset={() => setApplied(initial.join(', '))}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setApplied(data.getAll('namespaces').join(', ') || 'None');
      }}
    >
      <Field as={Fieldset}>
        <FieldsetLegend variant="label">Namespaces</FieldsetLegend>
        <CheckboxGroup name="namespaces" defaultValue={initial}>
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

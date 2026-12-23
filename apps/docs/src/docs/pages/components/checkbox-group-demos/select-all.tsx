import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { For } from 'solid-js';

export default function CheckboxGroupSelectAllDemo() {
  const namespaces = ['Article', 'Talk', 'User'];

  return (
    <Field as={Fieldset}>
      <FieldsetLegend variant="label">Search in</FieldsetLegend>
      <CheckboxGroup allValues={namespaces} defaultValue={['Article']}>
        <Label>
          <Checkbox parent />
          All namespaces
        </Label>
        <For each={namespaces}>
          {(name) => (
            <Label class="ms-7">
              <Checkbox value={name} />
              {name}
            </Label>
          )}
        </For>
      </CheckboxGroup>
    </Field>
  );
}

import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Field } from '@taxonlabs/fern/field';
import { Fieldset, FieldsetLegend } from '@taxonlabs/fern/fieldset';
import { Label } from '@taxonlabs/fern/label';
import { For } from 'solid-js';

export default function CheckboxGroupNestedParentDemo() {
  const pages = ['Article', 'User'];
  const discussions = ['Talk', 'User talk'];
  const namespaces = [...pages, ...discussions];

  return (
    <Field as={Fieldset}>
      <FieldsetLegend variant="label">Search in</FieldsetLegend>
      <CheckboxGroup allValues={namespaces} defaultValue={['Article', 'Talk']}>
        <Label>
          <Checkbox parent />
          All namespaces
        </Label>
        <For each={pages}>
          {(name) => (
            <Label class="ms-7">
              <Checkbox value={name} />
              {name}
            </Label>
          )}
        </For>
        <CheckboxGroup
          nested
          allValues={discussions}
          class="ms-7"
          aria-labelledby="discussion-pages"
        >
          <Label id="discussion-pages">
            <Checkbox parent />
            Discussion pages
          </Label>
          <For each={discussions}>
            {(name) => (
              <Label class="ms-7">
                <Checkbox value={name} />
                {name}
              </Label>
            )}
          </For>
        </CheckboxGroup>
      </CheckboxGroup>
    </Field>
  );
}

import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Label } from '@taxonlabs/fern/label';
import { createSignal } from 'solid-js';

export default function CheckboxGroupControlledDemo() {
  const [values, setValues] = createSignal(['article']);

  return (
    <div class="grid gap-3">
      <CheckboxGroup aria-label="Namespaces" value={values()} onChange={setValues}>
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
      <p role="status" class="text-small text-content-subtle">
        <bdi>{values().length} selected</bdi>
      </p>
    </div>
  );
}

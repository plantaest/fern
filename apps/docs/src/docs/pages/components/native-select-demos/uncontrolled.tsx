import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createSignal } from 'solid-js';

export default function NativeSelectUncontrolledDemo() {
  const [limit, setLimit] = createSignal('');

  return (
    <form
      class="grid w-full max-w-sm gap-3 text-small"
      onReset={() => setLimit('')}
      onSubmit={(event) => {
        event.preventDefault();
        setLimit(String(new FormData(event.currentTarget).get('limit')));
      }}
    >
      <Field>
        <Label>Results per page</Label>
        <NativeSelect name="limit">
          <option>10</option>
          <option defaultSelected>25</option>
          <option>50</option>
        </NativeSelect>
      </Field>
      <div class="flex gap-2">
        <Button type="submit" variant="surface">
          Apply
        </Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
      </div>
      <p role="status">{limit() && <bdi>Applied {limit()} results per page.</bdi>}</p>
    </form>
  );
}

import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function NativeSelectOpeningThePickerDemo() {
  let select: HTMLSelectElement | undefined;

  function openPicker() {
    select?.focus();
    select?.showPicker?.();
  }

  return (
    <div class="grid w-full max-w-sm gap-3">
      <Field>
        <Label>Namespace</Label>
        <NativeSelect ref={select}>
          <option>Article</option>
          <option>Talk</option>
          <option>User</option>
        </NativeSelect>
      </Field>
      <Button variant="surface" class="justify-self-start" onClick={openPicker}>
        Open picker
      </Button>
    </div>
  );
}

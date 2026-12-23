import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';

export default function FieldNativeSelectDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Watchlist duration</Label>
      <NativeSelect>
        <option value="week">One week</option>
        <option value="month">One month</option>
        <option value="permanent">Permanent</option>
      </NativeSelect>
      <FieldDescription>
        <bdi>Choose how long to watch this page.</bdi>
      </FieldDescription>
    </Field>
  );
}

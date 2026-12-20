import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createSignal } from 'solid-js';

export default function NativeSelectControlledDemo() {
  const [language, setLanguage] = createSignal('vi');

  return (
    <Field class="w-full max-w-sm">
      <Label>Wikipedia language</Label>
      <NativeSelect value={language()} onChange={(event) => setLanguage(event.currentTarget.value)}>
        <option value="vi">Vietnamese</option>
        <option value="en">English</option>
        <option value="fr">French</option>
      </NativeSelect>
      <p class="text-small text-content-subtle">
        <bdi>{language()}.wikipedia.org</bdi>
      </p>
    </Field>
  );
}

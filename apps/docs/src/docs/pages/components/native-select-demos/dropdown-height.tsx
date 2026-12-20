import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { For } from 'solid-js';

const languages = ['English', 'French', 'German', 'Italian', 'Japanese', 'Spanish', 'Vietnamese'];

export default function NativeSelectDropdownHeightDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>
          Language <code>max-block-size</code>
        </Label>
        <NativeSelect class="picker:[max-block-size:10rem]">
          <For each={languages}>{(language) => <option>{language}</option>}</For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>
          Language <code>max-h-40</code>
        </Label>
        <NativeSelect class="picker:max-h-40">
          <For each={languages}>{(language) => <option>{language}</option>}</For>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

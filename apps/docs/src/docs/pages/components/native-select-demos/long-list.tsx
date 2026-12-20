import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { For } from 'solid-js';

const projects = [
  'Wikipedia',
  'Wikimedia Commons',
  'Wikidata',
  'Wiktionary',
  'Wikibooks',
  'Wikinews',
  'Wikiquote',
  'Wikisource',
  'Wikiversity',
  'Wikivoyage',
  'Wikispecies',
  'Wikimedia Incubator',
  'Wikimedia Foundation Governance Wiki',
  'Meta-Wiki',
];

export default function NativeSelectLongListDemo() {
  return (
    <Field class="w-full max-w-56">
      <Label>Project</Label>
      <NativeSelect>
        <For each={projects}>{(project) => <option>{project}</option>}</For>
      </NativeSelect>
    </Field>
  );
}

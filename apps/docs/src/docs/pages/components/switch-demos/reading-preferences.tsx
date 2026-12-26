import { Field, FieldDescription } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';
import { createSignal } from 'solid-js';

export default function SwitchReadingPreferencesDemo() {
  const [serif, setSerif] = createSignal(true);

  return (
    <div class="grid w-full max-w-sm gap-4">
      <Field>
        <Label class="text-base">
          <span>Serif font</span>
          <Switch
            size="lg"
            class="ms-auto"
            checked={serif()}
            onChange={(event) => setSerif(event.currentTarget.checked)}
          />
        </Label>
        <FieldDescription>
          <bdi>Use a serif font for article text.</bdi>
        </FieldDescription>
      </Field>
      <p
        class={['rounded-base bg-surface-neutral-subtle p-4 text-body', { 'font-serif': serif() }]}
      >
        <bdi>The Red River flows through Hà Nội on its way to the Gulf of Tonkin.</bdi>
      </p>
    </div>
  );
}

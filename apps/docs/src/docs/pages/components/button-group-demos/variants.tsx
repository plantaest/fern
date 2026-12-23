import { Button, type ButtonVariant } from '@taxonlabs/fern/button';
import { ButtonGroup } from '@taxonlabs/fern/button-group';
import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';
import { createSignal, For } from 'solid-js';

const variants = ['solid', 'soft', 'surface', 'outline', 'ghost'] satisfies ButtonVariant[];

export default function ButtonGroupVariantsDemo() {
  const [disabled, setDisabled] = createSignal(false);

  return (
    <div class="grid grid-cols-[auto_auto] items-center gap-4">
      <For each={variants}>
        {(variant) => (
          <>
            <span class="text-extra-small text-content-subtle capitalize">{variant}</span>
            <ButtonGroup aria-label={`Export results (${variant})`} class="justify-self-start">
              <Button variant={variant} disabled={disabled()}>
                CSV
              </Button>
              <Button variant={variant} disabled={disabled()}>
                TSV
              </Button>
              <Button variant={variant} disabled={disabled()}>
                JSON
              </Button>
            </ButtonGroup>
          </>
        )}
      </For>

      <Label class="col-span-full justify-self-center">
        <Checkbox
          checked={disabled()}
          onChange={(event) => setDisabled(event.currentTarget.checked)}
        />
        Disable buttons
      </Label>
    </div>
  );
}

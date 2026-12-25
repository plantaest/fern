import { Button } from '@taxonlabs/fern/button';
import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';
import { createSignal } from 'solid-js';

export default function RadioGroupControlledDemo() {
  const [format, setFormat] = createSignal<string | null>(null);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <RadioGroup aria-label="Export format" value={format()} onChange={setFormat}>
        <Label>
          <Radio value="PDF" />
          PDF
        </Label>
        <Label>
          <Radio value="HTML" />
          HTML
        </Label>
      </RadioGroup>
      <Button
        variant="surface"
        class="justify-self-start"
        disabled={format() === null}
        onClick={() => setFormat(null)}
      >
        Clear selection
      </Button>
      <p role="status" class="text-small text-content-subtle">
        <bdi>Selected: {format() ?? 'None'}</bdi>
      </p>
    </div>
  );
}

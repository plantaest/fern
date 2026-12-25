import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';

export default function RadioGroupCustomizationDemo() {
  const radioClass = [
    'checked:bg-green-600',
    'checked:hover:bg-green-700',
    'checked:active:bg-green-800',
    'before:size-2.5',
  ];

  return (
    <RadioGroup
      aria-label="Page layout"
      defaultValue="standard"
      class="grid-cols-[1fr_auto] items-center gap-x-2 gap-y-3"
    >
      <Label for="layout-standard" class="font-normal">
        Standard
      </Label>
      <Radio id="layout-standard" value="standard" class={radioClass} />
      <Label for="layout-wide" class="font-normal">
        Wide
      </Label>
      <Radio id="layout-wide" value="wide" class={radioClass} />
    </RadioGroup>
  );
}

import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxCustomizationDemo() {
  return (
    <div class="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-3">
      <Label for="show-preview" class="font-normal">
        Show preview
      </Label>
      <Checkbox
        id="show-preview"
        class="rounded-none checked:bg-green-600 checked:hover:bg-green-700 checked:active:bg-green-800"
        defaultChecked
      />
      <Label for="show-changes" class="font-normal">
        Show changes
      </Label>
      <Checkbox
        id="show-changes"
        class="checked:not-indeterminate:before:[clip-path:inset(25%_round_1px)]"
        defaultChecked
      />
    </div>
  );
}

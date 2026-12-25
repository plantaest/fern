import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';

export default function RadioGroupHorizontalDemo() {
  return (
    <RadioGroup aria-label="Time range" defaultValue="week" class="flex flex-wrap gap-x-4 gap-y-2">
      <Label>
        <Radio value="day" />
        Day
      </Label>
      <Label>
        <Radio value="week" />
        Week
      </Label>
      <Label>
        <Radio value="month" />
        Month
      </Label>
    </RadioGroup>
  );
}

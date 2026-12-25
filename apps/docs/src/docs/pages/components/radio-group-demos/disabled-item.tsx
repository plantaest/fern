import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';

export default function RadioGroupDisabledItemDemo() {
  return (
    <RadioGroup aria-label="Export format" defaultValue="pdf">
      <Label>
        <Radio value="pdf" />
        PDF
      </Label>
      <Label>
        <Radio value="html" />
        HTML
      </Label>
      <Label>
        <Radio value="epub" disabled />
        EPUB (unavailable)
      </Label>
    </RadioGroup>
  );
}

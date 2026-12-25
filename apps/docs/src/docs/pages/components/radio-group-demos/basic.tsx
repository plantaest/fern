import { Label } from '@taxonlabs/fern/label';
import { Radio, RadioGroup } from '@taxonlabs/fern/radio-group';

export default function RadioGroupBasicDemo() {
  return (
    <RadioGroup aria-label="Namespace" defaultValue="article">
      <Label>
        <Radio value="article" />
        Article
      </Label>
      <Label>
        <Radio value="talk" />
        Talk
      </Label>
      <Label>
        <Radio value="user" />
        User
      </Label>
    </RadioGroup>
  );
}

import { Input } from '@taxonlabs/fern/input';
import { Label, LabelRequired } from '@taxonlabs/fern/label';

export default function LabelWrappingAControlDemo() {
  return (
    <Label class="grid w-full max-w-xs gap-2">
      <span>
        Page title <LabelRequired />
      </span>
      <Input required />
    </Label>
  );
}

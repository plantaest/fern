import { Input } from '@taxonlabs/fern/input';
import { Label, LabelOptional } from '@taxonlabs/fern/label';

export default function LabelDisabledDemo() {
  return (
    <div class="grid w-full max-w-xs gap-2">
      <Label for="namespace" disabled>
        Namespace <LabelOptional />
      </Label>
      <Input id="namespace" defaultValue="Article" disabled />
    </div>
  );
}

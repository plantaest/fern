import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function LabelBasicDemo() {
  return (
    <div class="grid w-full max-w-xs gap-2">
      <Label for="article-title">Article title</Label>
      <Input id="article-title" defaultValue="Hanoi" />
    </div>
  );
}

import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function LabelVisuallyHiddenDemo() {
  return (
    <div class="grid w-full max-w-xs">
      <Label for="article-search" class="sr-only">
        Search articles
      </Label>
      <Input id="article-search" type="search" placeholder="Search articles" />
    </div>
  );
}

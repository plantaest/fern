import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxCardStyleDemo() {
  return (
    <Label
      class="
        w-full max-w-sm rounded-base border border-line-subtle p-4
        hover:not-has-checked:bg-surface-interactive-subtle-hover
        has-checked:border-line-progressive has-checked:bg-surface-progressive-subtle
        has-focus-visible:outline-2 has-focus-visible:outline-offset-2
        has-focus-visible:outline-line-progressive-focus
      "
    >
      <Checkbox
        class="outline-none"
        aria-labelledby="watch-title"
        aria-describedby="watch-description"
      />
      <span class="grid gap-1">
        <span id="watch-title" class="font-medium">
          Watch this page
        </span>
        <span id="watch-description" class="text-content-subtle">
          <bdi>Show changes to this page on your watchlist.</bdi>
        </span>
      </span>
    </Label>
  );
}

import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';

export default function SwitchCardStyleDemo() {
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
      <span class="grid gap-1">
        <span id="discussion-tools-title" class="font-medium">
          Discussion tools
        </span>
        <span id="discussion-tools-description" class="text-content-subtle">
          <bdi>Reply directly to comments and start new discussions on talk pages.</bdi>
        </span>
      </span>
      <Switch
        class="ms-auto outline-none"
        aria-labelledby="discussion-tools-title"
        aria-describedby="discussion-tools-description"
      />
    </Label>
  );
}

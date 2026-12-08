import { Button } from '@taxonlabs/fern/button';
import { type ToastPlacement, toast } from '@taxonlabs/fern/toast';
import { For } from 'solid-js';

const placements = [
  ['top-start', 'Top start'],
  ['top', 'Top center'],
  ['top-end', 'Top end'],
  ['bottom-start', 'Bottom start'],
  ['bottom', 'Bottom center'],
  ['bottom-end', 'Bottom end'],
] satisfies [ToastPlacement, string][];

export default function ToastPlacementDemo() {
  return (
    <div class="grid grid-cols-3 gap-2">
      <For each={placements}>
        {([placement, label]) => (
          <Button
            variant="surface"
            onClick={() =>
              toast.create({
                id: placement,
                title: label,
                placement,
                duration: 4000,
              })
            }
          >
            {label}
          </Button>
        )}
      </For>
    </div>
  );
}

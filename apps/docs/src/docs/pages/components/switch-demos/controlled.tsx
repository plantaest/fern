import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';
import { createSignal, For } from 'solid-js';

const activity = [
  { action: 'Article edited', time: '10:32' },
  { action: 'Discussion started', time: '10:45' },
  { action: 'File uploaded', time: '11:20' },
];

export default function SwitchControlledDemo() {
  const [showTimestamps, setShowTimestamps] = createSignal(true);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <Label>
        <Switch
          checked={showTimestamps()}
          onChange={(event) => setShowTimestamps(event.currentTarget.checked)}
        />
        Show timestamps
      </Label>
      <ul class="m-0 grid gap-2 rounded-base bg-surface-neutral-subtle p-3 text-small">
        <For each={activity}>
          {(item) => (
            <li class="flex justify-between gap-3">
              <bdi>{item.action}</bdi>
              <time class={['text-content-subtle', { invisible: !showTimestamps() }]}>
                {item.time}
              </time>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

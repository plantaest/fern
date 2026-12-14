import { Input } from '@taxonlabs/fern/input';

export default function InputSizesDemo() {
  return (
    <div class="flex flex-wrap items-end justify-center gap-4">
      <label for="input-small" class="grid w-40 max-w-full gap-2 text-small">
        Small
        <Input id="input-small" size="sm" defaultValue="Wikipedia" />
      </label>
      <label for="input-default" class="grid w-40 max-w-full gap-2 text-small">
        Default
        <Input id="input-default" defaultValue="Wikipedia" />
      </label>
      <label for="input-large" class="grid w-40 max-w-full gap-2 text-small">
        Large
        <Input id="input-large" size="lg" defaultValue="Wikipedia" />
      </label>
    </div>
  );
}

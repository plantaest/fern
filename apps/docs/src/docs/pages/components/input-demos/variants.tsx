import { Input } from '@taxonlabs/fern/input';

export default function InputVariantsDemo() {
  return (
    <div class="flex flex-wrap justify-center gap-4">
      <label for="input-outline" class="grid w-52 max-w-full gap-2 text-small">
        <span>
          Page title <code>outline</code>
        </span>
        <Input id="input-outline" defaultValue="Wikipedia" />
      </label>
      <label for="input-soft" class="grid w-52 max-w-full gap-2 text-small">
        <span>
          Page title <code>soft</code>
        </span>
        <Input id="input-soft" variant="soft" defaultValue="Wikipedia" />
      </label>
    </div>
  );
}

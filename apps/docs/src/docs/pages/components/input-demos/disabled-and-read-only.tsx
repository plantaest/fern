import { Input } from '@taxonlabs/fern/input';

export default function InputDisabledAndReadOnlyDemo() {
  return (
    <div class="flex flex-wrap justify-center gap-4">
      <label for="input-disabled" class="grid w-52 max-w-full gap-2 text-small">
        Disabled
        <Input id="input-disabled" defaultValue="Talk:Wikipedia" disabled />
      </label>
      <label for="input-readonly" class="grid w-52 max-w-full gap-2 text-small">
        Read-only
        <Input id="input-readonly" defaultValue="Talk:Wikipedia" readonly />
      </label>
    </div>
  );
}

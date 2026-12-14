import { Input } from '@taxonlabs/fern/input';

export default function InputNumberDemo() {
  return (
    <label for="results-per-page" class="grid w-52 max-w-full gap-2 text-small">
      Results per page
      <Input id="results-per-page" type="number" min={10} max={100} step={10} defaultValue={20} />
    </label>
  );
}

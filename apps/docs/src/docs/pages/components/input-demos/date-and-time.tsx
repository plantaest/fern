import { Input } from '@taxonlabs/fern/input';

export default function InputDateAndTimeDemo() {
  return (
    <div class="flex max-w-2xl flex-wrap justify-center gap-4">
      <label for="date" class="grid w-44 max-w-full gap-2 text-small">
        Date
        <Input id="date" type="date" defaultValue="2026-03-01" />
      </label>
      <label for="time" class="grid w-44 max-w-full gap-2 text-small">
        Time
        <Input id="time" type="time" defaultValue="09:30" />
      </label>
      <label for="datetime" class="grid w-52 max-w-full gap-2 text-small">
        Date and time
        <Input id="datetime" type="datetime-local" defaultValue="2026-03-01T09:30" />
      </label>
      <label for="week" class="grid w-44 max-w-full gap-2 text-small">
        Week
        <Input id="week" type="week" defaultValue="2026-W09" />
      </label>
      <label for="month" class="grid w-44 max-w-full gap-2 text-small">
        Month
        <Input id="month" type="month" defaultValue="2026-03" />
      </label>
    </div>
  );
}

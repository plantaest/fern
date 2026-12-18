import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function InputDateAndTimeDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Date</Label>
        <Input type="date" defaultValue="2026-03-01" />
      </Field>
      <Field>
        <Label>Time</Label>
        <Input type="time" defaultValue="09:30" />
      </Field>
      <Field>
        <Label>Date and time</Label>
        <Input type="datetime-local" defaultValue="2026-03-01T09:30" />
      </Field>
      <Field>
        <Label>Week</Label>
        <Input type="week" defaultValue="2026-W09" />
      </Field>
      <Field>
        <Label>Month</Label>
        <Input type="month" defaultValue="2026-03" />
      </Field>
    </FieldGroup>
  );
}

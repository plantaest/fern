import { Field, FieldContent, FieldDescription, FieldGroup } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';

export default function FieldResponsiveDemo() {
  return (
    <FieldGroup
      class="
        w-full min-w-[min(16rem,100%)] max-w-full resize-x overflow-auto
        rounded-base border border-line-subtle p-4
      "
    >
      <Field orientation="responsive">
        <Label>Username</Label>
        <Input defaultValue="MapleEditor" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <Label>Limit</Label>
          <FieldDescription>Revisions per page</FieldDescription>
        </FieldContent>
        <FieldContent>
          <Input type="number" min={1} max={100} defaultValue={50} />
          <FieldDescription>
            <bdi>Enter a number from 1 to 100.</bdi>
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}

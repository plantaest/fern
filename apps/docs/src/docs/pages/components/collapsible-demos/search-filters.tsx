import { Button } from '@taxonlabs/fern/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@taxonlabs/fern/collapsible';
import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { cdxIconAdd, cdxIconSubtract } from '@wikimedia/codex-icons';
import { createSignal } from 'solid-js';

export default function CollapsibleSearchFiltersDemo() {
  const [open, setOpen] = createSignal(false);

  return (
    <Collapsible
      open={open()}
      onOpenChange={setOpen}
      class="w-full max-w-md text-small screen-small:self-start"
    >
      <div class="flex flex-wrap items-end gap-2">
        <Field class="min-w-32 flex-1">
          <Label>Search terms</Label>
          <Input type="search" />
        </Field>
        <CollapsibleTrigger as={Button} variant="outline">
          <Icon icon={open() ? cdxIconSubtract : cdxIconAdd} />
          More filters
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent class="grid gap-4 pt-4">
        <Field>
          <Label>Namespace</Label>
          <NativeSelect>
            <option>All namespaces</option>
            <option>Article</option>
            <option>Talk</option>
            <option>Help</option>
          </NativeSelect>
        </Field>
        <Field>
          <Label>Exclude words</Label>
          <Input />
        </Field>
      </CollapsibleContent>
    </Collapsible>
  );
}

import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupSizesDemo() {
  return (
    <div class="flex flex-wrap gap-6">
      <div class="grid gap-2">
        <span id="namespaces-small" class="text-small font-medium">
          Small
        </span>
        <CheckboxGroup aria-labelledby="namespaces-small" size="sm" defaultValue={['article']}>
          <Label>
            <Checkbox value="article" />
            Article
          </Label>
          <Label>
            <Checkbox value="talk" />
            Talk
          </Label>
        </CheckboxGroup>
      </div>
      <div class="grid gap-2">
        <span id="namespaces-default" class="text-small font-medium">
          Default
        </span>
        <CheckboxGroup
          aria-labelledby="namespaces-default"
          size="default"
          defaultValue={['article']}
        >
          <Label>
            <Checkbox value="article" />
            Article
          </Label>
          <Label>
            <Checkbox value="talk" />
            Talk
          </Label>
        </CheckboxGroup>
      </div>
    </div>
  );
}

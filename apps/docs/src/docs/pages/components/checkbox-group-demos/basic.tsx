import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Label } from '@taxonlabs/fern/label';

export default function CheckboxGroupBasicDemo() {
  return (
    <CheckboxGroup aria-label="Namespaces" defaultValue={['article']}>
      <Label>
        <Checkbox value="article" />
        Article
      </Label>
      <Label>
        <Checkbox value="talk" />
        Talk
      </Label>
      <Label>
        <Checkbox value="user" />
        User
      </Label>
    </CheckboxGroup>
  );
}

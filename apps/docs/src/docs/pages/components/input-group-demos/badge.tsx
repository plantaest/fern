import { Badge } from '@taxonlabs/fern/badge';
import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';

export default function InputGroupBadgeDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Article title</Label>
      <InputGroup>
        <Input defaultValue="History of Hanoi" aria-describedby="article-status" />
        <InputGroupAddon align="inline-end">
          <Badge id="article-status" status="progressive">
            Draft
          </Badge>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

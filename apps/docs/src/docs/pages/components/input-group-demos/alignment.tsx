import { Button } from '@taxonlabs/fern/button';
import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Textarea } from '@taxonlabs/fern/textarea';
import {
  cdxIconCode,
  cdxIconGlobe,
  cdxIconMessage,
  cdxIconSpeechBubble,
} from '@wikimedia/codex-icons';

export default function InputGroupAlignmentDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Project</Label>
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <Icon icon={cdxIconGlobe} />
          </InputGroupAddon>
          <NativeSelect>
            <option value="wikipedia">Wikipedia</option>
            <option value="wiktionary">Wiktionary</option>
            <option value="commons">Wikimedia Commons</option>
          </NativeSelect>
        </InputGroup>
      </Field>
      <Field>
        <Label>Email address</Label>
        <InputGroup>
          <Input type="email" placeholder="editor@example.org" />
          <InputGroupAddon align="inline-end">
            <Icon icon={cdxIconMessage} />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Source code</Label>
        <InputGroup>
          <InputGroupAddon align="block-start">
            <Icon icon={cdxIconCode} />
            <bdi>common.js</bdi>
          </InputGroupAddon>
          <Textarea class="font-mono" dir="ltr" placeholder="// Add JavaScript here" rows={3} />
        </InputGroup>
      </Field>
      <Field>
        <Label>Translation</Label>
        <InputGroup>
          <Textarea placeholder="Enter a translation…" rows={2} autosize />
          <InputGroupAddon align="block-end">
            <bdi>English → Vietnamese</bdi>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Quick reply</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSpeechBubble} />
          </InputGroupAddon>
          <Textarea placeholder="Write a reply…" rows={2} autosize />
          <InputGroupAddon align="inline-end" class="self-end">
            <Button size="sm" action="progressive">
              Send
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

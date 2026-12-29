import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import {
  cdxIconGlobe,
  cdxIconLinkExternal,
  cdxIconLogoWikimediaCommons,
  cdxIconLogoWikipedia,
  cdxIconSearch,
} from '@wikimedia/codex-icons';

export default function InputGroupIconsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>External website</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconGlobe} />
          </InputGroupAddon>
          <Input type="url" placeholder="https://example.org" />
          <InputGroupAddon align="inline-end">
            <Icon icon={cdxIconLinkExternal} />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Search Wikipedia and Wikimedia Commons</Label>
        <InputGroup>
          <InputGroupAddon>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
          <Input placeholder="Search articles and files" />
          <InputGroupAddon align="inline-end">
            <Icon icon={cdxIconLogoWikipedia} />
            <Icon icon={cdxIconLogoWikimediaCommons} />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

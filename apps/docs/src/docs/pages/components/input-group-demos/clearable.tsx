import { Button } from '@taxonlabs/fern/button';
import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { cdxIconClear, cdxIconSearch } from '@wikimedia/codex-icons';
import { createSignal, Show } from 'solid-js';

export default function InputGroupClearableDemo() {
  const [query, setQuery] = createSignal('');
  const [project, setProject] = createSignal('');
  let input: HTMLInputElement | undefined;
  let select: HTMLSelectElement | undefined;

  function clearSearch() {
    setQuery('');
    input?.focus();
  }

  function clearProject() {
    setProject('');
    select?.focus();
  }

  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Search articles</Label>
        <InputGroup>
          <Input
            ref={input}
            placeholder="Article title"
            value={query()}
            onInput={(event) => setQuery(event.currentTarget.value)}
          />
          <InputGroupAddon align="inline-end">
            <Show when={query()}>
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Clear search"
                onClick={clearSearch}
              >
                <Icon icon={cdxIconClear} />
              </Button>
            </Show>
            <Icon icon={cdxIconSearch} />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <Label>Project</Label>
        <InputGroup>
          <NativeSelect
            ref={select}
            placeholder="Select a project"
            value={project()}
            onChange={(event) => setProject(event.currentTarget.value)}
          >
            <option value="wikipedia">Wikipedia</option>
            <option value="wiktionary">Wiktionary</option>
            <option value="commons">Wikimedia Commons</option>
          </NativeSelect>
          <Show when={project()}>
            <InputGroupAddon align="inline-end">
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Clear project"
                onClick={clearProject}
              >
                <Icon icon={cdxIconClear} />
              </Button>
            </InputGroupAddon>
          </Show>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}

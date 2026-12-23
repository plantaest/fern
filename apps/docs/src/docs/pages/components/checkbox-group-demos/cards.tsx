import { Checkbox } from '@taxonlabs/fern/checkbox';
import { CheckboxGroup } from '@taxonlabs/fern/checkbox-group';
import { Icon } from '@taxonlabs/fern/icon';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconArticle, cdxIconBrowser, cdxIconCode } from '@wikimedia/codex-icons';
import { For } from 'solid-js';

export default function CheckboxGroupCardsDemo() {
  const formats = [
    { label: 'PDF', icon: cdxIconArticle, description: 'Print or share a copy.' },
    { label: 'HTML', icon: cdxIconBrowser, description: 'Read in a browser.' },
    { label: 'Wikitext', icon: cdxIconCode, description: 'Edit the wiki source.' },
  ];

  return (
    <div class="@container w-full">
      <CheckboxGroup
        aria-label="Export formats"
        defaultValue={['PDF']}
        class="gap-3 @min-[30rem]:grid-cols-3"
      >
        <For each={formats}>
          {(format) => (
            <Label
              class="
                grid-cols-[1fr_auto] gap-y-2 rounded-base border border-line-subtle p-4
                hover:not-has-checked:bg-surface-interactive-subtle-hover
                has-checked:border-line-progressive has-checked:bg-surface-progressive-subtle
                has-focus-visible:outline-2 has-focus-visible:outline-offset-2
                has-focus-visible:outline-line-progressive-focus
              "
            >
              <Icon icon={format.icon} class="size-5" />
              <Checkbox
                class="outline-none"
                value={format.label}
                aria-labelledby={`format-${format.label}`}
                aria-describedby={`description-${format.label}`}
              />
              <span class="col-span-full grid gap-1">
                <span id={`format-${format.label}`} class="font-medium">
                  {format.label}
                </span>
                <span id={`description-${format.label}`} class="text-content-subtle">
                  <bdi>{format.description}</bdi>
                </span>
              </span>
            </Label>
          )}
        </For>
      </CheckboxGroup>
    </div>
  );
}

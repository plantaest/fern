import { Icon } from '@taxonlabs/fern/icon';
import { Label } from '@taxonlabs/fern/label';
import { Switch } from '@taxonlabs/fern/switch';
import { cdxIconCheck, cdxIconClose } from '@wikimedia/codex-icons';

export default function SwitchCustomizationDemo() {
  return (
    <div class="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-3">
      <Label for="syntax-highlighting" class="font-normal">
        Syntax highlighting
      </Label>
      <Switch
        id="syntax-highlighting"
        class="justify-self-center checked:bg-green-600 checked:hover:bg-green-700 checked:active:bg-green-800"
        defaultChecked
      />
      <Label for="autosave-drafts" class="font-normal">
        Autosave drafts
      </Label>
      <div class="group relative grid">
        <Switch id="autosave-drafts" size="lg" class="peer" defaultChecked />
        <span class="pointer-events-none absolute start-2.5 top-2.5 grid size-3 peer-checked:start-6.5">
          <Icon icon={cdxIconClose} class="size-3 group-has-checked:hidden" />
          <Icon icon={cdxIconCheck} class="hidden size-3 text-blue-600 group-has-checked:block" />
        </span>
      </div>
    </div>
  );
}

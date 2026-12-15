import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconUserAvatar } from '@wikimedia/codex-icons';

export default function LabelWithAnIconDemo() {
  return (
    <div class="grid w-full max-w-xs gap-2">
      <Label for="username" class="flex items-center gap-1">
        <Icon icon={cdxIconUserAvatar} />
        Username
      </Label>
      <Input id="username" />
    </div>
  );
}

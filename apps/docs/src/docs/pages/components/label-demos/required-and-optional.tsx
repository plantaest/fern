import { Input } from '@taxonlabs/fern/input';
import { Label, LabelOptional, LabelRequired } from '@taxonlabs/fern/label';

export default function LabelRequiredAndOptionalDemo() {
  return (
    <div class="grid w-full max-w-xs gap-6">
      <div class="grid gap-2">
        <Label for="new-title">
          New title <LabelRequired />
        </Label>
        <Input id="new-title" required />
      </div>
      <div class="grid gap-2">
        <Label for="move-reason">
          Reason <LabelOptional />
        </Label>
        <Input id="move-reason" />
      </div>
      <div class="grid gap-2" lang="vi">
        <Label for="edit-summary">
          Tóm lược <LabelOptional>(tùy chọn)</LabelOptional>
        </Label>
        <Input id="edit-summary" />
      </div>
    </div>
  );
}

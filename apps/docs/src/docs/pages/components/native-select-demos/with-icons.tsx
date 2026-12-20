import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import {
  cdxIconArticle,
  cdxIconArticles,
  cdxIconSpeechBubble,
  cdxIconUserAvatar,
} from '@wikimedia/codex-icons';

export default function NativeSelectWithIconsDemo() {
  return (
    <Field class="w-full max-w-sm">
      <Label>Namespace</Label>
      <NativeSelect
        placeholder={{
          text: 'Choose a namespace',
          icon: <Icon icon={cdxIconArticles} />,
        }}
      >
        <option value="0">
          <span class="flex items-center gap-2">
            <Icon icon={cdxIconArticle} />
            Article
          </span>
        </option>
        <option value="1">
          <span class="flex items-center gap-2">
            <Icon icon={cdxIconSpeechBubble} />
            Talk
          </span>
        </option>
        <option value="2">
          <span class="flex items-center gap-2">
            <Icon icon={cdxIconUserAvatar} />
            User
          </span>
        </option>
      </NativeSelect>
    </Field>
  );
}

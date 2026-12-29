import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input } from '@taxonlabs/fern/input';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { cdxIconCheck, cdxIconCopy } from '@wikimedia/codex-icons';
import { createSignal, onCleanup } from 'solid-js';

export default function InputGroupCopyToClipboardDemo() {
  const url = 'https://en.wikipedia.org/wiki/Hanoi';
  const [status, setStatus] = createSignal<'idle' | 'copied' | 'error'>('idle');
  let timer: ReturnType<typeof setTimeout>;

  onCleanup(() => clearTimeout(timer));

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      clearTimeout(timer);
      setStatus('copied');
      timer = setTimeout(() => setStatus('idle'), 1500);
    } catch {
      clearTimeout(timer);
      setStatus('error');
    }
  }

  return (
    <Field class="w-full max-w-sm">
      <Label>Article link</Label>
      <InputGroup>
        <Input readonly value={url} />
        <InputGroupAddon align="inline-end">
          <Button variant="ghost" size="icon-sm" aria-label="Copy article link" onClick={copy}>
            <Icon icon={status() === 'copied' ? cdxIconCheck : cdxIconCopy} />
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <span
        role="status"
        class={status() === 'error' ? 'text-small text-content-error' : 'sr-only'}
      >
        {status() === 'copied' && 'Link copied.'}
        {status() === 'error' && <bdi>Select the link and copy it manually.</bdi>}
      </span>
    </Field>
  );
}

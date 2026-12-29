import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { InputGroup, InputGroupAddon } from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { Spinner } from '@taxonlabs/fern/spinner';
import { Textarea } from '@taxonlabs/fern/textarea';
import {
  cdxIconAdd,
  cdxIconArrowUp,
  cdxIconArticle,
  cdxIconAttachment,
  cdxIconClose,
  cdxIconLanguage,
} from '@wikimedia/codex-icons';
import { createSignal, onCleanup, Show } from 'solid-js';

export default function InputGroupAiPromptDemo() {
  const [prompt, setPrompt] = createSignal('');
  const [fileName, setFileName] = createSignal('');
  const [includeArticle, setIncludeArticle] = createSignal(true);
  const [sending, setSending] = createSignal(false);
  const [status, setStatus] = createSignal('');
  let timer: ReturnType<typeof setTimeout>;
  let file: HTMLInputElement | undefined;
  let editor: HTMLTextAreaElement | undefined;

  onCleanup(() => clearTimeout(timer));

  function removeFile() {
    if (file) {
      file.value = '';
    }
    setFileName('');
  }

  function addPrompt(text: string) {
    setPrompt((current) => (current.trim() ? `${current}\n${text}` : text));
    setStatus('');
    editor?.focus();
  }

  function send() {
    setSending(true);
    setStatus('Sending…');
    setPrompt('');
    removeFile();
    editor?.focus();

    timer = setTimeout(() => {
      setSending(false);
      setStatus('Demo complete. Nothing was sent.');
    }, 1000);
  }

  return (
    <div class="grid w-full max-w-md gap-2">
      <input
        hidden
        type="file"
        ref={file}
        onChange={(event) => {
          setFileName(event.currentTarget.files?.[0]?.name ?? '');
          setStatus('');
        }}
      />
      <Field>
        <Label>Ask about an article</Label>
        <InputGroup>
          <InputGroupAddon align="block-start">
            <Button
              variant="outline"
              size="sm"
              aria-label={
                includeArticle()
                  ? 'Remove Wikipedia:Sandbox from context'
                  : 'Add context from Wikipedia:Sandbox'
              }
              onClick={() => setIncludeArticle(!includeArticle())}
            >
              <Icon icon={cdxIconArticle} />
              {includeArticle() ? 'Wikipedia:Sandbox' : 'Add context'}
              <Icon icon={includeArticle() ? cdxIconClose : cdxIconAdd} />
            </Button>
            <Show when={fileName()}>
              <Button
                variant="outline"
                size="sm"
                class="min-w-0 max-w-full"
                aria-label={`Remove file ${fileName()}`}
                title={fileName()}
                onClick={() => {
                  removeFile();
                  editor?.focus();
                }}
              >
                <Icon icon={cdxIconAttachment} />
                <bdi class="truncate">{fileName()}</bdi>
                <Icon icon={cdxIconClose} />
              </Button>
            </Show>
          </InputGroupAddon>
          <Textarea
            ref={editor}
            class="max-h-40 overflow-y-auto"
            rows={2}
            autosize
            placeholder="Suggest improvements to this draft…"
            value={prompt()}
            onInput={(event) => {
              setPrompt(event.currentTarget.value);
              setStatus('');
            }}
          />
          <InputGroupAddon align="block-end">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Attach file"
              onClick={() => file?.click()}
            >
              <Icon icon={cdxIconAttachment} />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Add summary prompt"
              title="Add summary prompt"
              onClick={() => addPrompt('Summarize this article in three sentences.')}
            >
              <Icon icon={cdxIconArticle} />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Add translation prompt"
              title="Add translation prompt"
              onClick={() => addPrompt('Translate this article into Vietnamese.')}
            >
              <Icon icon={cdxIconLanguage} />
            </Button>
            <Button
              class="ms-auto"
              size="icon-sm"
              action="progressive"
              aria-label="Send prompt"
              disabled={sending() || !prompt().trim()}
              onClick={send}
            >
              <Show when={sending()} fallback={<Icon icon={cdxIconArrowUp} />}>
                <Spinner size="sm" aria-hidden="true" />
              </Show>
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <p role="status" class="min-h-5 text-small text-content-subtle">
        {status()}
      </p>
    </div>
  );
}

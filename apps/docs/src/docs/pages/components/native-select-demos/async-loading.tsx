import { Button } from '@taxonlabs/fern/button';
import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Spinner } from '@taxonlabs/fern/spinner';
import { cdxIconReload } from '@wikimedia/codex-icons';
import { createEffect, createSignal, For, Show } from 'solid-js';

const projects = ['Wikipedia', 'Wikimedia Commons', 'Wiktionary'];

export default function NativeSelectAsyncLoadingDemo() {
  const [loading, setLoading] = createSignal(false);

  createEffect(loading, (pending) => {
    if (pending) {
      const timer = setTimeout(() => setLoading(false), 1500);
      return () => clearTimeout(timer);
    }
  });

  return (
    <Field class="w-full max-w-sm">
      <Label>Wikimedia project</Label>
      <div class="flex gap-2">
        <Show
          when={!loading()}
          fallback={
            <NativeSelect
              class="flex-1"
              disabled
              aria-busy="true"
              placeholder="Loading projects…"
            />
          }
        >
          <NativeSelect class="flex-1" placeholder="Select a project">
            <For each={projects}>{(project) => <option>{project}</option>}</For>
          </NativeSelect>
        </Show>
        <Button variant="surface" disabled={loading()} onClick={() => setLoading(true)}>
          {loading() ? <Spinner aria-hidden="true" /> : <Icon icon={cdxIconReload} />}
          Reload
        </Button>
      </div>
    </Field>
  );
}

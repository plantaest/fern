import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Textarea, type TextareaSize, type TextareaVariant } from '@taxonlabs/fern/textarea';
import { createMemo, createSignal, For } from 'solid-js';
import { CodeBlock, Preview, PreviewFrame } from '../../ui';
import TextareaAutosizeDemo from './textarea-demos/autosize';
import autosizeSource from './textarea-demos/autosize.tsx?raw';
import TextareaCharacterCounterDemo from './textarea-demos/character-counter';
import characterCounterSource from './textarea-demos/character-counter.tsx?raw';
import TextareaControlledDemo from './textarea-demos/controlled';
import controlledSource from './textarea-demos/controlled.tsx?raw';
import TextareaCustomRowsDemo from './textarea-demos/custom-rows';
import customRowsSource from './textarea-demos/custom-rows.tsx?raw';
import TextareaDisabledAndReadOnlyDemo from './textarea-demos/disabled-and-read-only';
import disabledAndReadOnlySource from './textarea-demos/disabled-and-read-only.tsx?raw';
import TextareaResizeDemo from './textarea-demos/resize';
import resizeSource from './textarea-demos/resize.tsx?raw';
import TextareaSizesDemo from './textarea-demos/sizes';
import sizesSource from './textarea-demos/sizes.tsx?raw';
import TextareaUncontrolledDemo from './textarea-demos/uncontrolled';
import uncontrolledSource from './textarea-demos/uncontrolled.tsx?raw';
import TextareaValidationDemo from './textarea-demos/validation';
import validationSource from './textarea-demos/validation.tsx?raw';
import TextareaVariantsDemo from './textarea-demos/variants';
import variantsSource from './textarea-demos/variants.tsx?raw';

const variants = ['outline', 'soft', 'ghost'] as const satisfies readonly TextareaVariant[];
const sizes = ['sm', 'default', 'lg'] as const satisfies readonly TextareaSize[];
const states = ['default', 'invalid', 'disabled', 'read-only'] as const;
type TextareaState = (typeof states)[number];

export function TextareaPlayground() {
  const [variant, setVariant] = createSignal<TextareaVariant>('outline');
  const [rows, setRows] = createSignal(3);
  const [autosize, setAutosize] = createSignal(false);
  const [size, setSize] = createSignal<TextareaSize>('default');
  const [state, setState] = createSignal<TextareaState>('default');

  const code = createMemo(() => {
    const attrs = [
      'aria-label="Preview textarea"',
      variant() !== 'outline' && `variant="${variant()}"`,
      size() !== 'default' && `size="${size()}"`,
      rows() !== 3 && `rows={${rows()}}`,
      autosize() && 'autosize',
      'defaultValue="Check the sources for this claim."',
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
      state() === 'read-only' && 'readonly',
    ].filter(Boolean);

    return attrs.length > 2
      ? `<Textarea\n  ${attrs.join('\n  ')}\n/>`
      : `<Textarea ${attrs.join(' ')} />`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <Textarea
            aria-label="Preview textarea"
            class="w-full max-w-sm"
            variant={variant()}
            size={size()}
            rows={rows()}
            autosize={autosize()}
            defaultValue="Check the sources for this claim."
            aria-invalid={state() === 'invalid' || undefined}
            disabled={state() === 'disabled'}
            readonly={state() === 'read-only'}
          />
        </Preview>
        <div
          class="
            flex flex-col gap-4 p-5 bg-surface-neutral-subtle border-t border-line-subtle
            @min-[35rem]:border-t-0 @min-[35rem]:border-s
          "
        >
          <Field>
            <Label>Variant</Label>
            <NativeSelect
              value={variant()}
              onChange={(event) => setVariant(event.currentTarget.value as TextareaVariant)}
            >
              <For each={variants}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>Size</Label>
            <NativeSelect
              value={size()}
              onChange={(event) => setSize(event.currentTarget.value as TextareaSize)}
            >
              <For each={sizes}>
                {(value) => (
                  <option value={value} defaultSelected={value === size()}>
                    {value}
                  </option>
                )}
              </For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>Rows</Label>
            <NativeSelect
              value={rows()}
              onChange={(event) => setRows(Number(event.currentTarget.value))}
            >
              <For each={[1, 2, 3, 4, 5, 6, 8]}>
                {(value) => (
                  <option value={value} defaultSelected={value === rows()}>
                    {value}
                  </option>
                )}
              </For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>State</Label>
            <NativeSelect
              value={state()}
              onChange={(event) => setState(event.currentTarget.value as TextareaState)}
            >
              <For each={states}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Label>
            <Checkbox
              checked={autosize()}
              onChange={(event) => setAutosize(event.currentTarget.checked)}
            />
            Autosize
          </Label>
        </div>
      </div>
      <CodeBlock code={code()} />
    </PreviewFrame>
  );
}

export const textareaVariantsExample = {
  component: TextareaVariantsDemo,
  source: variantsSource,
};

export const textareaSizesExample = {
  component: TextareaSizesDemo,
  source: sizesSource,
};

export const textareaDisabledAndReadOnlyExample = {
  component: TextareaDisabledAndReadOnlyDemo,
  source: disabledAndReadOnlySource,
};

export const textareaUncontrolledExample = {
  component: TextareaUncontrolledDemo,
  source: uncontrolledSource,
};

export const textareaControlledExample = {
  component: TextareaControlledDemo,
  source: controlledSource,
};

export const textareaCustomRowsExample = {
  component: TextareaCustomRowsDemo,
  source: customRowsSource,
};

export const textareaResizeExample = {
  component: TextareaResizeDemo,
  source: resizeSource,
};

export const textareaAutosizeExample = {
  component: TextareaAutosizeDemo,
  source: autosizeSource,
};

export const textareaCharacterCounterExample = {
  component: TextareaCharacterCounterDemo,
  source: characterCounterSource,
};

export const textareaValidationExample = {
  component: TextareaValidationDemo,
  source: validationSource,
};

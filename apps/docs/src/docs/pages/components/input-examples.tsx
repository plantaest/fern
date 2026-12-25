import { Field } from '@taxonlabs/fern/field';
import { Input, type InputProps, type InputSize, type InputVariant } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { CodeBlock, Preview, PreviewFrame } from '../../ui';
import InputControlledDemo from './input-demos/controlled';
import controlledSource from './input-demos/controlled.tsx?raw';
import InputDateAndTimeDemo from './input-demos/date-and-time';
import dateAndTimeSource from './input-demos/date-and-time.tsx?raw';
import InputDisabledAndReadOnlyDemo from './input-demos/disabled-and-read-only';
import disabledAndReadOnlySource from './input-demos/disabled-and-read-only.tsx?raw';
import InputNumberDemo from './input-demos/number';
import numberSource from './input-demos/number.tsx?raw';
import InputSizesDemo from './input-demos/sizes';
import sizesSource from './input-demos/sizes.tsx?raw';
import InputUncontrolledDemo from './input-demos/uncontrolled';
import uncontrolledSource from './input-demos/uncontrolled.tsx?raw';
import InputValidationDemo from './input-demos/validation';
import validationSource from './input-demos/validation.tsx?raw';
import InputVariantsDemo from './input-demos/variants';
import variantsSource from './input-demos/variants.tsx?raw';

type InputType = NonNullable<InputProps['type']>;

const sampleValues = {
  text: 'Wikipedia',
  search: 'Wikimedia Commons',
  email: 'editor@example.org',
  password: 'example',
  tel: '+1 202 555 0100',
  url: 'https://en.wikipedia.org',
  number: '20',
  date: '2026-03-01',
  time: '09:30',
  'datetime-local': '2026-03-01T09:30',
  week: '2026-W09',
  month: '2026-03',
} satisfies Record<InputType, string>;

const variants = ['outline', 'soft', 'ghost'] as const satisfies readonly InputVariant[];
const sizes = ['sm', 'default', 'lg'] as const satisfies readonly InputSize[];
const states = ['default', 'invalid', 'disabled', 'read-only'] as const;
type InputState = (typeof states)[number];

export function InputPlayground() {
  const [variant, setVariant] = createSignal<InputVariant>('outline');
  const [type, setType] = createSignal<InputType>('text');
  const [size, setSize] = createSignal<InputSize>('default');
  const [state, setState] = createSignal<InputState>('default');

  const code = createMemo(() => {
    const attrs = [
      'aria-label="Preview input"',
      type() !== 'text' && `type="${type()}"`,
      variant() !== 'outline' && `variant="${variant()}"`,
      size() !== 'default' && `size="${size()}"`,
      `defaultValue="${sampleValues[type()]}"`,
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
      state() === 'read-only' && 'readonly',
    ].filter(Boolean);

    return attrs.length > 2
      ? `<Input\n  ${attrs.join('\n  ')}\n/>`
      : `<Input ${attrs.join(' ')} />`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <Show when={type()} keyed>
            {(inputType) => (
              <Input
                aria-label="Preview input"
                class="w-full max-w-xs"
                type={inputType}
                variant={variant()}
                size={size()}
                defaultValue={sampleValues[inputType]}
                aria-invalid={state() === 'invalid' || undefined}
                disabled={state() === 'disabled'}
                readonly={state() === 'read-only'}
              />
            )}
          </Show>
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
              onChange={(event) => setVariant(event.currentTarget.value as InputVariant)}
            >
              <For each={variants}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>Type</Label>
            <NativeSelect
              value={type()}
              onChange={(event) => setType(event.currentTarget.value as InputType)}
            >
              <For each={Object.keys(sampleValues)}>
                {(value) => <option value={value}>{value}</option>}
              </For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>Size</Label>
            <NativeSelect
              value={size()}
              onChange={(event) => setSize(event.currentTarget.value as InputSize)}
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
            <Label>State</Label>
            <NativeSelect
              value={state()}
              onChange={(event) => setState(event.currentTarget.value as InputState)}
            >
              <For each={states}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
        </div>
      </div>
      <CodeBlock code={code()} />
    </PreviewFrame>
  );
}

export const inputVariantsExample = {
  component: InputVariantsDemo,
  source: variantsSource,
};

export const inputSizesExample = {
  component: InputSizesDemo,
  source: sizesSource,
};

export const inputDisabledAndReadOnlyExample = {
  component: InputDisabledAndReadOnlyDemo,
  source: disabledAndReadOnlySource,
};

export const inputUncontrolledExample = {
  component: InputUncontrolledDemo,
  source: uncontrolledSource,
};

export const inputControlledExample = {
  component: InputControlledDemo,
  source: controlledSource,
};

export const inputNumberExample = {
  component: InputNumberDemo,
  source: numberSource,
};

export const inputDateAndTimeExample = {
  component: InputDateAndTimeDemo,
  source: dateAndTimeSource,
};

export const inputValidationExample = {
  component: InputValidationDemo,
  source: validationSource,
};

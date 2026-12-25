import { Checkbox, type CheckboxSize, type CheckboxVariant } from '@taxonlabs/fern/checkbox';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { createMemo, createSignal, For } from 'solid-js';
import { CodeBlock, Preview, PreviewFrame } from '../../ui';
import CheckboxBasicDemo from './checkbox-demos/basic';
import basicSource from './checkbox-demos/basic.tsx?raw';
import CheckboxCardStyleDemo from './checkbox-demos/card-style';
import cardStyleSource from './checkbox-demos/card-style.tsx?raw';
import CheckboxControlledDemo from './checkbox-demos/controlled';
import controlledSource from './checkbox-demos/controlled.tsx?raw';
import CheckboxCustomizationDemo from './checkbox-demos/customization';
import customizationSource from './checkbox-demos/customization.tsx?raw';
import CheckboxDisabledDemo from './checkbox-demos/disabled';
import disabledSource from './checkbox-demos/disabled.tsx?raw';
import CheckboxIndeterminateDemo from './checkbox-demos/indeterminate';
import indeterminateSource from './checkbox-demos/indeterminate.tsx?raw';
import CheckboxLongLabelDemo from './checkbox-demos/long-label';
import longLabelSource from './checkbox-demos/long-label.tsx?raw';
import CheckboxSizesDemo from './checkbox-demos/sizes';
import sizesSource from './checkbox-demos/sizes.tsx?raw';
import CheckboxUncontrolledDemo from './checkbox-demos/uncontrolled';
import uncontrolledSource from './checkbox-demos/uncontrolled.tsx?raw';
import CheckboxValidationDemo from './checkbox-demos/validation';
import validationSource from './checkbox-demos/validation.tsx?raw';
import CheckboxVariantsDemo from './checkbox-demos/variants';
import variantsSource from './checkbox-demos/variants.tsx?raw';
import CheckboxWithADescriptionDemo from './checkbox-demos/with-a-description';
import withADescriptionSource from './checkbox-demos/with-a-description.tsx?raw';

const variants = ['default', 'soft'] as const satisfies readonly CheckboxVariant[];
const sizes = ['sm', 'default'] as const satisfies readonly CheckboxSize[];
const states = ['default', 'invalid', 'disabled'] as const;
type CheckboxState = (typeof states)[number];

export function CheckboxPlayground() {
  const [variant, setVariant] = createSignal<CheckboxVariant>('default');
  const [size, setSize] = createSignal<CheckboxSize>('default');
  const [state, setState] = createSignal<CheckboxState>('default');
  const [checked, setChecked] = createSignal(false);
  const [mixed, setMixed] = createSignal(false);

  const code = createMemo(() => {
    const attrs = [
      variant() !== 'default' && `variant="${variant()}"`,
      size() !== 'default' && `size="${size()}"`,
      checked() && 'defaultChecked',
      mixed() && 'indeterminate',
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
    ].filter(Boolean);

    const input =
      attrs.length > 2
        ? `<Checkbox\n    ${attrs.join('\n    ')}\n  />`
        : `<Checkbox${attrs.length ? ` ${attrs.join(' ')}` : ''} />`;
    return `<Label>\n  ${input}\n  Watch this page\n</Label>`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <Label>
            <Checkbox
              variant={variant()}
              size={size()}
              checked={checked()}
              indeterminate={mixed()}
              disabled={state() === 'disabled'}
              aria-invalid={state() === 'invalid' || undefined}
              onChange={(event) => {
                setChecked(event.currentTarget.checked);
                setMixed(false);
              }}
            />
            Watch this page
          </Label>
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
              onChange={(event) => setVariant(event.currentTarget.value as CheckboxVariant)}
            >
              <For each={variants}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>Size</Label>
            <NativeSelect
              value={size()}
              onChange={(event) => setSize(event.currentTarget.value as CheckboxSize)}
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
              onChange={(event) => setState(event.currentTarget.value as CheckboxState)}
            >
              <For each={states}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Label>
            <Checkbox
              checked={checked()}
              onChange={(event) => setChecked(event.currentTarget.checked)}
            />
            Checked
          </Label>
          <Label>
            <Checkbox
              checked={mixed()}
              onChange={(event) => setMixed(event.currentTarget.checked)}
            />
            Indeterminate
          </Label>
        </div>
      </div>
      <CodeBlock code={code()} />
    </PreviewFrame>
  );
}

export const checkboxBasicExample = {
  component: CheckboxBasicDemo,
  source: basicSource,
};

export const checkboxVariantsExample = {
  component: CheckboxVariantsDemo,
  source: variantsSource,
};

export const checkboxSizesExample = {
  component: CheckboxSizesDemo,
  source: sizesSource,
};

export const checkboxDisabledExample = {
  component: CheckboxDisabledDemo,
  source: disabledSource,
};

export const checkboxIndeterminateExample = {
  component: CheckboxIndeterminateDemo,
  source: indeterminateSource,
};

export const checkboxWithADescriptionExample = {
  component: CheckboxWithADescriptionDemo,
  source: withADescriptionSource,
};

export const checkboxLongLabelExample = {
  component: CheckboxLongLabelDemo,
  source: longLabelSource,
};

export const checkboxUncontrolledExample = {
  component: CheckboxUncontrolledDemo,
  source: uncontrolledSource,
};

export const checkboxControlledExample = {
  component: CheckboxControlledDemo,
  source: controlledSource,
};

export const checkboxValidationExample = {
  component: CheckboxValidationDemo,
  source: validationSource,
};

export const checkboxCardStyleExample = {
  component: CheckboxCardStyleDemo,
  source: cardStyleSource,
};

export const checkboxCustomizationExample = {
  component: CheckboxCustomizationDemo,
  source: customizationSource,
};

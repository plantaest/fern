import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Radio, RadioGroup, type RadioSize, type RadioVariant } from '@taxonlabs/fern/radio-group';
import { createMemo, createSignal, For } from 'solid-js';
import { CodeBlock, Preview, PreviewFrame } from '../../ui';
import RadioGroupBasicDemo from './radio-group-demos/basic';
import basicSource from './radio-group-demos/basic.tsx?raw';
import RadioGroupCardsDemo from './radio-group-demos/cards';
import cardsSource from './radio-group-demos/cards.tsx?raw';
import RadioGroupControlledDemo from './radio-group-demos/controlled';
import controlledSource from './radio-group-demos/controlled.tsx?raw';
import RadioGroupCustomizationDemo from './radio-group-demos/customization';
import customizationSource from './radio-group-demos/customization.tsx?raw';
import RadioGroupDisabledGroupDemo from './radio-group-demos/disabled-group';
import disabledGroupSource from './radio-group-demos/disabled-group.tsx?raw';
import RadioGroupDisabledItemDemo from './radio-group-demos/disabled-item';
import disabledItemSource from './radio-group-demos/disabled-item.tsx?raw';
import RadioGroupHorizontalDemo from './radio-group-demos/horizontal';
import horizontalSource from './radio-group-demos/horizontal.tsx?raw';
import RadioGroupSizesDemo from './radio-group-demos/sizes';
import sizesSource from './radio-group-demos/sizes.tsx?raw';
import RadioGroupStandaloneRadiosDemo from './radio-group-demos/standalone-radios';
import standaloneRadiosSource from './radio-group-demos/standalone-radios.tsx?raw';
import RadioGroupUncontrolledDemo from './radio-group-demos/uncontrolled';
import uncontrolledSource from './radio-group-demos/uncontrolled.tsx?raw';
import RadioGroupValidationDemo from './radio-group-demos/validation';
import validationSource from './radio-group-demos/validation.tsx?raw';
import RadioGroupVariantsDemo from './radio-group-demos/variants';
import variantsSource from './radio-group-demos/variants.tsx?raw';
import RadioGroupWithADescriptionDemo from './radio-group-demos/with-a-description';
import withADescriptionSource from './radio-group-demos/with-a-description.tsx?raw';
import RadioGroupWithCustomInputDemo from './radio-group-demos/with-custom-input';
import withCustomInputSource from './radio-group-demos/with-custom-input.tsx?raw';

const variants = ['default', 'soft'] as const satisfies readonly RadioVariant[];
const sizes = ['sm', 'default'] as const satisfies readonly RadioSize[];
const states = ['default', 'invalid', 'disabled'] as const;
type RadioState = (typeof states)[number];

export function RadioGroupPlayground() {
  const [variant, setVariant] = createSignal<RadioVariant>('default');
  const [size, setSize] = createSignal<RadioSize>('default');
  const [state, setState] = createSignal<RadioState>('default');

  const code = createMemo(() => {
    const attrs = [
      'aria-label="Page layout"',
      'defaultValue="standard"',
      variant() !== 'default' && `variant="${variant()}"`,
      size() !== 'default' && `size="${size()}"`,
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
    ].filter(Boolean);

    const props = attrs.length > 2 ? `\n  ${attrs.join('\n  ')}\n` : ` ${attrs.join(' ')}`;
    return `<RadioGroup${props}>
  <Label>
    <Radio value="standard" />
    Standard
  </Label>
  <Label>
    <Radio value="wide" />
    Wide
  </Label>
</RadioGroup>`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <RadioGroup
            aria-label="Page layout"
            defaultValue="standard"
            variant={variant()}
            size={size()}
            disabled={state() === 'disabled'}
            aria-invalid={state() === 'invalid' || undefined}
          >
            <Label>
              <Radio value="standard" />
              Standard
            </Label>
            <Label>
              <Radio value="wide" />
              Wide
            </Label>
          </RadioGroup>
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
              onChange={(event) => setVariant(event.currentTarget.value as RadioVariant)}
            >
              <For each={variants}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>Size</Label>
            <NativeSelect
              value={size()}
              onChange={(event) => setSize(event.currentTarget.value as RadioSize)}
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
              onChange={(event) => setState(event.currentTarget.value as RadioState)}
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

export const radioGroupBasicExample = {
  component: RadioGroupBasicDemo,
  source: basicSource,
};

export const radioGroupStandaloneRadiosExample = {
  component: RadioGroupStandaloneRadiosDemo,
  source: standaloneRadiosSource,
};

export const radioGroupVariantsExample = {
  component: RadioGroupVariantsDemo,
  source: variantsSource,
};

export const radioGroupSizesExample = {
  component: RadioGroupSizesDemo,
  source: sizesSource,
};

export const radioGroupHorizontalExample = {
  component: RadioGroupHorizontalDemo,
  source: horizontalSource,
};

export const radioGroupDisabledGroupExample = {
  component: RadioGroupDisabledGroupDemo,
  source: disabledGroupSource,
};

export const radioGroupDisabledItemExample = {
  component: RadioGroupDisabledItemDemo,
  source: disabledItemSource,
};

export const radioGroupWithADescriptionExample = {
  component: RadioGroupWithADescriptionDemo,
  source: withADescriptionSource,
};

export const radioGroupUncontrolledExample = {
  component: RadioGroupUncontrolledDemo,
  source: uncontrolledSource,
};

export const radioGroupControlledExample = {
  component: RadioGroupControlledDemo,
  source: controlledSource,
};

export const radioGroupValidationExample = {
  component: RadioGroupValidationDemo,
  source: validationSource,
};

export const radioGroupWithCustomInputExample = {
  component: RadioGroupWithCustomInputDemo,
  source: withCustomInputSource,
};

export const radioGroupCardsExample = {
  component: RadioGroupCardsDemo,
  source: cardsSource,
};

export const radioGroupCustomizationExample = {
  component: RadioGroupCustomizationDemo,
  source: customizationSource,
};

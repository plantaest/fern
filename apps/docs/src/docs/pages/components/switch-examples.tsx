import { Checkbox } from '@taxonlabs/fern/checkbox';
import { Field } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Switch, type SwitchSize } from '@taxonlabs/fern/switch';
import { createMemo, createSignal, For } from 'solid-js';
import { CodeBlock, Preview, PreviewFrame } from '../../ui';
import SwitchBasicDemo from './switch-demos/basic';
import basicSource from './switch-demos/basic.tsx?raw';
import SwitchCardStyleDemo from './switch-demos/card-style';
import cardStyleSource from './switch-demos/card-style.tsx?raw';
import SwitchControlledDemo from './switch-demos/controlled';
import controlledSource from './switch-demos/controlled.tsx?raw';
import SwitchCustomizationDemo from './switch-demos/customization';
import customizationSource from './switch-demos/customization.tsx?raw';
import SwitchDisabledDemo from './switch-demos/disabled';
import disabledSource from './switch-demos/disabled.tsx?raw';
import SwitchLabelPlacementDemo from './switch-demos/label-placement';
import labelPlacementSource from './switch-demos/label-placement.tsx?raw';
import SwitchReadingPreferencesDemo from './switch-demos/reading-preferences';
import readingPreferencesSource from './switch-demos/reading-preferences.tsx?raw';
import SwitchSettingsDemo from './switch-demos/settings';
import settingsSource from './switch-demos/settings.tsx?raw';
import SwitchSizesDemo from './switch-demos/sizes';
import sizesSource from './switch-demos/sizes.tsx?raw';
import SwitchUncontrolledDemo from './switch-demos/uncontrolled';
import uncontrolledSource from './switch-demos/uncontrolled.tsx?raw';
import SwitchValidationDemo from './switch-demos/validation';
import validationSource from './switch-demos/validation.tsx?raw';
import SwitchWithADescriptionDemo from './switch-demos/with-a-description';
import withADescriptionSource from './switch-demos/with-a-description.tsx?raw';

const sizes = ['sm', 'default', 'lg'] as const satisfies readonly SwitchSize[];
const states = ['default', 'invalid', 'disabled'] as const;
type SwitchState = (typeof states)[number];

export function SwitchPlayground() {
  const [size, setSize] = createSignal<SwitchSize>('default');
  const [state, setState] = createSignal<SwitchState>('default');
  const [checked, setChecked] = createSignal(false);

  const code = createMemo(() => {
    const attrs = [
      size() !== 'default' && `size="${size()}"`,
      checked() && 'defaultChecked',
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
    ].filter(Boolean);

    const input =
      attrs.length > 2
        ? `<Switch\n    ${attrs.join('\n    ')}\n  />`
        : `<Switch${attrs.length ? ` ${attrs.join(' ')}` : ''} />`;
    return `<Label>\n  ${input}\n  Live preview\n</Label>`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <Label>
            <Switch
              size={size()}
              checked={checked()}
              disabled={state() === 'disabled'}
              aria-invalid={state() === 'invalid' || undefined}
              onChange={(event) => setChecked(event.currentTarget.checked)}
            />
            Live preview
          </Label>
        </Preview>
        <div
          class="
            flex flex-col gap-4 p-5 bg-surface-neutral-subtle border-t border-line-subtle
            @min-[35rem]:border-t-0 @min-[35rem]:border-s
          "
        >
          <Field>
            <Label>Size</Label>
            <NativeSelect
              value={size()}
              onChange={(event) => setSize(event.currentTarget.value as SwitchSize)}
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
              onChange={(event) => setState(event.currentTarget.value as SwitchState)}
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
        </div>
      </div>
      <CodeBlock code={code()} />
    </PreviewFrame>
  );
}

export const switchBasicExample = {
  component: SwitchBasicDemo,
  source: basicSource,
};

export const switchSizesExample = {
  component: SwitchSizesDemo,
  source: sizesSource,
};

export const switchDisabledExample = {
  component: SwitchDisabledDemo,
  source: disabledSource,
};

export const switchLabelPlacementExample = {
  component: SwitchLabelPlacementDemo,
  source: labelPlacementSource,
};

export const switchWithADescriptionExample = {
  component: SwitchWithADescriptionDemo,
  source: withADescriptionSource,
};

export const switchUncontrolledExample = {
  component: SwitchUncontrolledDemo,
  source: uncontrolledSource,
};

export const switchControlledExample = {
  component: SwitchControlledDemo,
  source: controlledSource,
};

export const switchValidationExample = {
  component: SwitchValidationDemo,
  source: validationSource,
};

export const switchSettingsExample = {
  component: SwitchSettingsDemo,
  source: settingsSource,
};

export const switchReadingPreferencesExample = {
  component: SwitchReadingPreferencesDemo,
  source: readingPreferencesSource,
};

export const switchCardStyleExample = {
  component: SwitchCardStyleDemo,
  source: cardStyleSource,
};

export const switchCustomizationExample = {
  component: SwitchCustomizationDemo,
  source: customizationSource,
};

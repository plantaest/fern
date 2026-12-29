import { Field } from '@taxonlabs/fern/field';
import { Icon } from '@taxonlabs/fern/icon';
import { Input, type InputSize, type InputVariant } from '@taxonlabs/fern/input';
import {
  InputGroup,
  InputGroupAddon,
  type InputGroupAddonAlign,
} from '@taxonlabs/fern/input-group';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { Textarea } from '@taxonlabs/fern/textarea';
import { cdxIconArticle, cdxIconEdit, cdxIconSearch } from '@wikimedia/codex-icons';
import { createMemo, createSignal, For } from 'solid-js';
import { CodeBlock, Preview, PreviewFrame } from '../../ui';
import InputGroupAiPromptDemo from './input-group-demos/ai-prompt';
import aiPromptSource from './input-group-demos/ai-prompt.tsx?raw';
import InputGroupAlignmentDemo from './input-group-demos/alignment';
import alignmentSource from './input-group-demos/alignment.tsx?raw';
import InputGroupBadgeDemo from './input-group-demos/badge';
import badgeSource from './input-group-demos/badge.tsx?raw';
import InputGroupBasicDemo from './input-group-demos/basic';
import basicSource from './input-group-demos/basic.tsx?raw';
import InputGroupCharacterCounterDemo from './input-group-demos/character-counter';
import characterCounterSource from './input-group-demos/character-counter.tsx?raw';
import InputGroupClearableDemo from './input-group-demos/clearable';
import clearableSource from './input-group-demos/clearable.tsx?raw';
import InputGroupCopyToClipboardDemo from './input-group-demos/copy-to-clipboard';
import copyToClipboardSource from './input-group-demos/copy-to-clipboard.tsx?raw';
import InputGroupCustomizationDemo from './input-group-demos/customization';
import customizationSource from './input-group-demos/customization.tsx?raw';
import InputGroupDisabledAndReadOnlyDemo from './input-group-demos/disabled-and-read-only';
import disabledAndReadOnlySource from './input-group-demos/disabled-and-read-only.tsx?raw';
import InputGroupIconsDemo from './input-group-demos/icons';
import iconsSource from './input-group-demos/icons.tsx?raw';
import InputGroupKeyboardShortcutDemo from './input-group-demos/keyboard-shortcut';
import keyboardShortcutSource from './input-group-demos/keyboard-shortcut.tsx?raw';
import InputGroupLoadingDemo from './input-group-demos/loading';
import loadingSource from './input-group-demos/loading.tsx?raw';
import InputGroupPasswordVisibilityDemo from './input-group-demos/password-visibility';
import passwordVisibilitySource from './input-group-demos/password-visibility.tsx?raw';
import InputGroupSizesDemo from './input-group-demos/sizes';
import sizesSource from './input-group-demos/sizes.tsx?raw';
import InputGroupTextDemo from './input-group-demos/text';
import textSource from './input-group-demos/text.tsx?raw';
import InputGroupValidationDemo from './input-group-demos/validation';
import validationSource from './input-group-demos/validation.tsx?raw';
import InputGroupVariantsDemo from './input-group-demos/variants';
import variantsSource from './input-group-demos/variants.tsx?raw';

const controls = ['Input', 'Textarea', 'NativeSelect'] as const;
type Control = (typeof controls)[number];
const icons = { Input: cdxIconSearch, Textarea: cdxIconEdit, NativeSelect: cdxIconArticle };
const iconNames = {
  Input: 'cdxIconSearch',
  Textarea: 'cdxIconEdit',
  NativeSelect: 'cdxIconArticle',
};
const namespaces = ['Article', 'Talk', 'User'];
const alignments = [
  'inline-start',
  'inline-end',
  'block-start',
  'block-end',
] as const satisfies readonly InputGroupAddonAlign[];
const variants = ['outline', 'soft', 'ghost'] as const satisfies readonly InputVariant[];
const sizes = ['sm', 'default', 'lg'] as const satisfies readonly InputSize[];
const states = ['default', 'invalid', 'disabled', 'read-only'] as const;
type InputState = (typeof states)[number];

export function InputGroupPlayground() {
  const [control, setControl] = createSignal<Control>('Input');
  const [variant, setVariant] = createSignal<InputVariant>('outline');
  const [align, setAlign] = createSignal<InputGroupAddonAlign>('inline-start');
  const [size, setSize] = createSignal<InputSize>('default');
  const [state, setState] = createSignal<InputState>('default');

  const availableStates = () => (control() === 'NativeSelect' ? states.slice(0, -1) : states);
  const shared = {
    get variant() {
      return variant();
    },
    get size() {
      return size();
    },
    get 'aria-invalid'() {
      return state() === 'invalid' || undefined;
    },
    get disabled() {
      return state() === 'disabled';
    },
  };

  const code = createMemo(() => {
    const attrs = [
      control() === 'Input' && 'aria-label="Search Wikipedia"',
      control() === 'Input' && 'placeholder="Search Wikipedia"',
      control() === 'Textarea' && 'aria-label="Translation"',
      control() === 'Textarea' && 'placeholder="Enter a translation…"',
      control() === 'Textarea' && 'rows={3}',
      control() === 'NativeSelect' && 'aria-label="Namespace"',
      variant() !== 'outline' && `variant="${variant()}"`,
      size() !== 'default' && `size="${size()}"`,
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
      state() === 'read-only' && 'readonly',
    ].filter(Boolean);
    const position = align() === 'inline-start' ? '' : ` align="${align()}"`;
    const options = namespaces.map((name) => `    <option>${name}</option>`).join('\n');
    const end = control() === 'NativeSelect' ? `>\n${options}\n  </NativeSelect>` : '/>';

    return `<InputGroup>
  <InputGroupAddon${position}>
    <Icon icon={${iconNames[control()]}} />
  </InputGroupAddon>
  <${control()}
    ${attrs.join('\n    ')}
  ${end}
</InputGroup>`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <InputGroup class="w-full max-w-xs">
            <InputGroupAddon align={align()}>
              <Icon icon={icons[control()]} />
            </InputGroupAddon>
            {control() === 'NativeSelect' ? (
              <NativeSelect {...shared} aria-label="Namespace">
                <For each={namespaces}>{(name) => <option>{name}</option>}</For>
              </NativeSelect>
            ) : control() === 'Textarea' ? (
              <Textarea
                {...shared}
                aria-label="Translation"
                placeholder="Enter a translation…"
                rows={3}
                readonly={state() === 'read-only'}
              />
            ) : (
              <Input
                {...shared}
                aria-label="Search Wikipedia"
                placeholder="Search Wikipedia"
                readonly={state() === 'read-only'}
              />
            )}
          </InputGroup>
        </Preview>
        <div
          class="
            flex flex-col gap-4 p-5 bg-surface-neutral-subtle border-t border-line-subtle
            @min-[35rem]:border-t-0 @min-[35rem]:border-s
          "
        >
          <Field>
            <Label>Control</Label>
            <NativeSelect
              value={control()}
              onChange={(event) => {
                const next = event.currentTarget.value as Control;
                if (next === 'NativeSelect' && state() === 'read-only') {
                  setState('default');
                }
                setControl(next);
              }}
            >
              <For each={controls}>{(name) => <option>{name}</option>}</For>
            </NativeSelect>
          </Field>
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
            <Label>Align</Label>
            <NativeSelect
              value={align()}
              onChange={(event) => setAlign(event.currentTarget.value as InputGroupAddonAlign)}
            >
              <For each={alignments}>{(value) => <option value={value}>{value}</option>}</For>
            </NativeSelect>
          </Field>
          <Field>
            <Label>State</Label>
            <NativeSelect
              value={state()}
              onChange={(event) => setState(event.currentTarget.value as InputState)}
            >
              <For each={availableStates()}>
                {(value) => <option value={value}>{value}</option>}
              </For>
            </NativeSelect>
          </Field>
        </div>
      </div>
      <CodeBlock code={code()} />
    </PreviewFrame>
  );
}

export const inputGroupBasicExample = {
  component: InputGroupBasicDemo,
  source: basicSource,
};

export const inputGroupVariantsExample = {
  component: InputGroupVariantsDemo,
  source: variantsSource,
};

export const inputGroupSizesExample = {
  component: InputGroupSizesDemo,
  source: sizesSource,
};

export const inputGroupAlignmentExample = {
  component: InputGroupAlignmentDemo,
  source: alignmentSource,
};

export const inputGroupIconsExample = {
  component: InputGroupIconsDemo,
  source: iconsSource,
};

export const inputGroupTextExample = {
  component: InputGroupTextDemo,
  source: textSource,
};

export const inputGroupBadgeExample = {
  component: InputGroupBadgeDemo,
  source: badgeSource,
};

export const inputGroupKeyboardShortcutExample = {
  component: InputGroupKeyboardShortcutDemo,
  source: keyboardShortcutSource,
};

export const inputGroupLoadingExample = {
  component: InputGroupLoadingDemo,
  source: loadingSource,
};

export const inputGroupDisabledAndReadOnlyExample = {
  component: InputGroupDisabledAndReadOnlyDemo,
  source: disabledAndReadOnlySource,
};

export const inputGroupValidationExample = {
  component: InputGroupValidationDemo,
  source: validationSource,
};

export const inputGroupClearableExample = {
  component: InputGroupClearableDemo,
  source: clearableSource,
};

export const inputGroupPasswordVisibilityExample = {
  component: InputGroupPasswordVisibilityDemo,
  source: passwordVisibilitySource,
};

export const inputGroupCopyToClipboardExample = {
  component: InputGroupCopyToClipboardDemo,
  source: copyToClipboardSource,
};

export const inputGroupCharacterCounterExample = {
  component: InputGroupCharacterCounterDemo,
  source: characterCounterSource,
};

export const inputGroupAiPromptExample = {
  component: InputGroupAiPromptDemo,
  source: aiPromptSource,
};

export const inputGroupCustomizationExample = {
  component: InputGroupCustomizationDemo,
  source: customizationSource,
};

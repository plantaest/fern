import {
  NativeSelect,
  type NativeSelectCheckmark,
  type NativeSelectPicker,
  type NativeSelectSize,
  type NativeSelectVariant,
} from '@taxonlabs/fern/native-select';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { CodeBlock, Field, fieldControlClasses, Preview, PreviewFrame } from '../../ui';
import NativeSelectAsyncLoadingDemo from './native-select-demos/async-loading';
import asyncLoadingSource from './native-select-demos/async-loading.tsx?raw';
import NativeSelectChevronDemo from './native-select-demos/chevron';
import chevronSource from './native-select-demos/chevron.tsx?raw';
import NativeSelectControlledDemo from './native-select-demos/controlled';
import controlledSource from './native-select-demos/controlled.tsx?raw';
import NativeSelectControlledMultipleDemo from './native-select-demos/controlled-multiple';
import controlledMultipleSource from './native-select-demos/controlled-multiple.tsx?raw';
import NativeSelectDisabledDemo from './native-select-demos/disabled';
import disabledSource from './native-select-demos/disabled.tsx?raw';
import NativeSelectDropdownHeightDemo from './native-select-demos/dropdown-height';
import dropdownHeightSource from './native-select-demos/dropdown-height.tsx?raw';
import NativeSelectDropdownPlacementDemo from './native-select-demos/dropdown-placement';
import dropdownPlacementSource from './native-select-demos/dropdown-placement.tsx?raw';
import NativeSelectGroupsDemo from './native-select-demos/groups';
import groupsSource from './native-select-demos/groups.tsx?raw';
import NativeSelectListboxDemo from './native-select-demos/listbox';
import listboxSource from './native-select-demos/listbox.tsx?raw';
import NativeSelectLongListDemo from './native-select-demos/long-list';
import longListSource from './native-select-demos/long-list.tsx?raw';
import NativeSelectMaxSelectionDemo from './native-select-demos/max-selection';
import maxSelectionSource from './native-select-demos/max-selection.tsx?raw';
import NativeSelectMultipleDemo from './native-select-demos/multiple';
import multipleSource from './native-select-demos/multiple.tsx?raw';
import NativeSelectOpeningThePickerDemo from './native-select-demos/opening-the-picker';
import openingThePickerSource from './native-select-demos/opening-the-picker.tsx?raw';
import NativeSelectPlaceholderDemo from './native-select-demos/placeholder';
import placeholderSource from './native-select-demos/placeholder.tsx?raw';
import NativeSelectRichOptionsDemo from './native-select-demos/rich-options';
import richOptionsSource from './native-select-demos/rich-options.tsx?raw';
import NativeSelectSeparatorDemo from './native-select-demos/separator';
import separatorSource from './native-select-demos/separator.tsx?raw';
import NativeSelectSizesDemo from './native-select-demos/sizes';
import sizesSource from './native-select-demos/sizes.tsx?raw';
import NativeSelectSortingDemo from './native-select-demos/sorting';
import sortingSource from './native-select-demos/sorting.tsx?raw';
import NativeSelectUncontrolledDemo from './native-select-demos/uncontrolled';
import uncontrolledSource from './native-select-demos/uncontrolled.tsx?raw';
import NativeSelectValidationDemo from './native-select-demos/validation';
import validationSource from './native-select-demos/validation.tsx?raw';
import NativeSelectVariantsDemo from './native-select-demos/variants';
import variantsSource from './native-select-demos/variants.tsx?raw';
import NativeSelectWithDescriptionsDemo from './native-select-demos/with-descriptions';
import withDescriptionsSource from './native-select-demos/with-descriptions.tsx?raw';
import NativeSelectWithIconsDemo from './native-select-demos/with-icons';
import withIconsSource from './native-select-demos/with-icons.tsx?raw';
import NativeSelectWithIconsAndDescriptionsDemo from './native-select-demos/with-icons-and-descriptions';
import withIconsAndDescriptionsSource from './native-select-demos/with-icons-and-descriptions.tsx?raw';
import NativeSelectWithThumbnailsDemo from './native-select-demos/with-thumbnails';
import withThumbnailsSource from './native-select-demos/with-thumbnails.tsx?raw';
import NativeSelectWithoutCheckmarkDemo from './native-select-demos/without-checkmark';
import withoutCheckmarkSource from './native-select-demos/without-checkmark.tsx?raw';

const variants = ['outline', 'soft', 'ghost'] as const satisfies readonly NativeSelectVariant[];
const sizes = ['sm', 'default', 'lg'] as const satisfies readonly NativeSelectSize[];
const pickers = ['auto', 'system'] as const satisfies readonly NativeSelectPicker[];
const states = ['default', 'invalid', 'disabled'] as const;
type NativeSelectState = (typeof states)[number];

export function NativeSelectPlayground() {
  const [variant, setVariant] = createSignal<NativeSelectVariant>('outline');
  const [size, setSize] = createSignal<NativeSelectSize>('default');
  const [picker, setPicker] = createSignal<NativeSelectPicker>('auto');
  const [checkmark, setCheckmark] = createSignal<NativeSelectCheckmark>('start');
  const [showPlaceholder, setShowPlaceholder] = createSignal(false);
  const [multiple, setMultiple] = createSignal(false);
  const [state, setState] = createSignal<NativeSelectState>('default');

  const label = () => (multiple() ? 'Namespaces (multiple allowed)' : 'Namespace');
  const placeholder = () => (!multiple() && showPlaceholder() ? 'Select a namespace' : undefined);
  const code = createMemo(() => {
    const attrs = [
      `aria-label="${label()}"`,
      multiple() && 'multiple',
      placeholder() && `placeholder="${placeholder()}"`,
      variant() !== 'outline' && `variant="${variant()}"`,
      size() !== 'default' && `size="${size()}"`,
      picker() !== 'auto' && `picker="${picker()}"`,
      picker() === 'auto' && checkmark() !== 'start' && `checkmark="${checkmark()}"`,
      state() === 'invalid' && 'aria-invalid',
      state() === 'disabled' && 'disabled',
    ].filter(Boolean);

    const props = attrs.length > 2 ? `\n  ${attrs.join('\n  ')}\n` : ` ${attrs.join(' ')}`;
    return `<NativeSelect${props}>
  <option value="0">Article</option>
  <option value="1">Talk</option>
  <option value="12">Help</option>
</NativeSelect>`;
  });

  return (
    <PreviewFrame class="playground @container">
      <div class="grid grid-cols-1 @min-[35rem]:grid-cols-[minmax(0,1fr)_15rem]">
        <Preview kind="playground">
          <Show when={multiple() ? 'multiple' : placeholder() ? 'placeholder' : 'single'} keyed>
            {(mode) => (
              <NativeSelect
                aria-label={label()}
                {...(mode === 'multiple'
                  ? { multiple: true as const }
                  : { placeholder: placeholder() })}
                class="w-full max-w-sm"
                variant={variant()}
                size={size()}
                picker={picker()}
                checkmark={checkmark()}
                aria-invalid={state() === 'invalid' || undefined}
                disabled={state() === 'disabled'}
              >
                <option value="0">Article</option>
                <option value="1">Talk</option>
                <option value="12">Help</option>
              </NativeSelect>
            )}
          </Show>
        </Preview>
        <div
          class="
            flex flex-col gap-4 p-5 bg-surface-neutral-subtle border-t border-line-subtle
            @min-[35rem]:border-t-0 @min-[35rem]:border-s
          "
        >
          <Field label="Variant" for="native-select-variant">
            <select
              id="native-select-variant"
              class={fieldControlClasses}
              value={variant()}
              onChange={(event) => setVariant(event.currentTarget.value as NativeSelectVariant)}
            >
              <For each={variants}>{(value) => <option value={value}>{value}</option>}</For>
            </select>
          </Field>
          <Field label="Size" for="native-select-size">
            <select
              id="native-select-size"
              class={fieldControlClasses}
              value={size()}
              onChange={(event) => setSize(event.currentTarget.value as NativeSelectSize)}
            >
              <For each={sizes}>{(value) => <option value={value}>{value}</option>}</For>
            </select>
          </Field>
          <Field label="Picker" for="native-select-picker">
            <select
              id="native-select-picker"
              class={fieldControlClasses}
              value={picker()}
              onChange={(event) => setPicker(event.currentTarget.value as NativeSelectPicker)}
            >
              <For each={pickers}>{(value) => <option value={value}>{value}</option>}</For>
            </select>
          </Field>
          <Field label="Checkmark" for="native-select-checkmark">
            <select
              id="native-select-checkmark"
              class={fieldControlClasses}
              disabled={picker() === 'system'}
              value={checkmark()}
              onChange={(event) => setCheckmark(event.currentTarget.value as NativeSelectCheckmark)}
            >
              <option value="start">start</option>
              <option value="end">end</option>
              <option value="none">none</option>
            </select>
          </Field>
          <Field label="State" for="native-select-state">
            <select
              id="native-select-state"
              class={fieldControlClasses}
              value={state()}
              onChange={(event) => setState(event.currentTarget.value as NativeSelectState)}
            >
              <For each={states}>{(value) => <option value={value}>{value}</option>}</For>
            </select>
          </Field>
          <label class="flex items-center gap-2 text-small font-normal">
            <input
              class="size-4 m-0 accent-surface-progressive"
              type="checkbox"
              disabled={multiple()}
              checked={!!placeholder()}
              onChange={(event) => setShowPlaceholder(event.currentTarget.checked)}
            />
            Placeholder
          </label>
          <label class="flex items-center gap-2 text-small font-normal">
            <input
              class="size-4 m-0 accent-surface-progressive"
              type="checkbox"
              checked={multiple()}
              onChange={(event) => setMultiple(event.currentTarget.checked)}
            />
            Multiple
          </label>
        </div>
      </div>
      <CodeBlock code={code()} />
    </PreviewFrame>
  );
}

export const nativeSelectVariantsExample = {
  component: NativeSelectVariantsDemo,
  source: variantsSource,
};

export const nativeSelectSizesExample = {
  component: NativeSelectSizesDemo,
  source: sizesSource,
};

export const nativeSelectDisabledExample = {
  component: NativeSelectDisabledDemo,
  source: disabledSource,
};

export const nativeSelectPlaceholderExample = {
  component: NativeSelectPlaceholderDemo,
  source: placeholderSource,
};

export const nativeSelectUncontrolledExample = {
  component: NativeSelectUncontrolledDemo,
  source: uncontrolledSource,
};

export const nativeSelectControlledExample = {
  component: NativeSelectControlledDemo,
  source: controlledSource,
};

export const nativeSelectValidationExample = {
  component: NativeSelectValidationDemo,
  source: validationSource,
};

export const nativeSelectAsyncLoadingExample = {
  component: NativeSelectAsyncLoadingDemo,
  source: asyncLoadingSource,
};

export const nativeSelectSortingExample = {
  component: NativeSelectSortingDemo,
  source: sortingSource,
};

export const nativeSelectGroupsExample = {
  component: NativeSelectGroupsDemo,
  source: groupsSource,
};

export const nativeSelectSeparatorExample = {
  component: NativeSelectSeparatorDemo,
  source: separatorSource,
};

export const nativeSelectWithIconsExample = {
  component: NativeSelectWithIconsDemo,
  source: withIconsSource,
};

export const nativeSelectWithDescriptionsExample = {
  component: NativeSelectWithDescriptionsDemo,
  source: withDescriptionsSource,
};

export const nativeSelectWithIconsAndDescriptionsExample = {
  component: NativeSelectWithIconsAndDescriptionsDemo,
  source: withIconsAndDescriptionsSource,
};

export const nativeSelectWithThumbnailsExample = {
  component: NativeSelectWithThumbnailsDemo,
  source: withThumbnailsSource,
};

export const nativeSelectRichOptionsExample = {
  component: NativeSelectRichOptionsDemo,
  source: richOptionsSource,
};

export const nativeSelectWithoutCheckmarkExample = {
  component: NativeSelectWithoutCheckmarkDemo,
  source: withoutCheckmarkSource,
};

export const nativeSelectChevronExample = {
  component: NativeSelectChevronDemo,
  source: chevronSource,
};

export const nativeSelectLongListExample = {
  component: NativeSelectLongListDemo,
  source: longListSource,
};

export const nativeSelectDropdownHeightExample = {
  component: NativeSelectDropdownHeightDemo,
  source: dropdownHeightSource,
};

export const nativeSelectDropdownPlacementExample = {
  component: NativeSelectDropdownPlacementDemo,
  source: dropdownPlacementSource,
};

export const nativeSelectOpeningThePickerExample = {
  component: NativeSelectOpeningThePickerDemo,
  source: openingThePickerSource,
};

export const nativeSelectMultipleExample = {
  component: NativeSelectMultipleDemo,
  source: multipleSource,
};

export const nativeSelectControlledMultipleExample = {
  component: NativeSelectControlledMultipleDemo,
  source: controlledMultipleSource,
};

export const nativeSelectMaxSelectionExample = {
  component: NativeSelectMaxSelectionDemo,
  source: maxSelectionSource,
};

export const nativeSelectListboxExample = {
  component: NativeSelectListboxDemo,
  source: listboxSource,
};

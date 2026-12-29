import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createMemo, isHydrating, omit } from 'solid-js';
import { useFieldControl } from '../field/field-control.js';

const nativeSelectVariants = cva('fern-native-select', {
  variants: {
    variant: {
      outline: null,
      soft: 'fern-native-select-variant--soft',
      ghost: 'fern-native-select-variant--ghost',
    },
    size: {
      sm: 'fern-native-select-size--sm',
      default: null,
      lg: 'fern-native-select-size--lg',
    },
    checkmark: {
      start: null,
      end: 'fern-native-select-checkmark--end',
      none: 'fern-native-select-checkmark--none',
    },
    picker: {
      auto: null,
      system: 'fern-native-select-picker--system',
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'default',
    picker: 'auto',
    checkmark: 'start',
  },
});

export type NativeSelectVariant = NonNullable<VariantProps<typeof nativeSelectVariants>['variant']>;
export type NativeSelectSize = NonNullable<VariantProps<typeof nativeSelectVariants>['size']>;
export type NativeSelectPicker = NonNullable<VariantProps<typeof nativeSelectVariants>['picker']>;

export type NativeSelectCheckmark = NonNullable<
  VariantProps<typeof nativeSelectVariants>['checkmark']
>;

export interface NativeSelectPlaceholder {
  text: string;
  icon?: JSX.Element;
  disabled?: boolean;
  hidden?: boolean;
}

interface NativeSelectBaseProps
  extends Omit<JSX.IntrinsicElements['select'], 'aria-invalid' | 'multiple' | 'size' | 'value'> {
  'aria-invalid'?: JSX.IntrinsicElements['select']['aria-invalid'] | boolean;
  variant?: NativeSelectVariant;
  size?: NativeSelectSize;
  rows?: number;
  picker?: NativeSelectPicker;
  checkmark?: NativeSelectCheckmark;
}

export type NativeSelectProps = NativeSelectBaseProps &
  (
    | { multiple?: false; value?: string | number; placeholder?: string | NativeSelectPlaceholder }
    | { multiple: true; value?: string[]; placeholder?: never }
  );

/** A select with native form and keyboard behavior. */
export function NativeSelect(props: NativeSelectProps) {
  const field = useFieldControl(props);
  const rows = () => {
    const count = props.rows ?? 1;
    return Number.isSafeInteger(count) && count > 1 ? count : 1;
  };
  const placeholder = createMemo<NativeSelectPlaceholder | undefined>(() => {
    const value = props.placeholder;
    return typeof value === 'string' ? { text: value } : value;
  });
  const rest = omit(
    props,
    'multiple',
    'ref',
    'variant',
    'size',
    'rows',
    'picker',
    'checkmark',
    'placeholder',
    'children',
    'class',
    'id',
    'disabled',
    'aria-invalid',
    'aria-describedby',
  );

  // Solid skips value writes on hydration when the select already contains options.
  function syncInitialValue(select: HTMLSelectElement) {
    if (!isHydrating()) {
      return;
    }

    const value = props.value;
    if (Array.isArray(value)) {
      const selected = new Set(value);
      for (const option of select.options) {
        option.selected = selected.has(option.value);
      }
    } else if (value !== undefined && select.value !== String(value)) {
      select.value = String(value);
    }
  }

  return (
    <select
      multiple={props.multiple}
      size={props.multiple || rows() > 1 ? rows() : undefined}
      {...rest}
      ref={[syncInitialValue, props.ref]}
      id={field.id()}
      disabled={field.disabled()}
      aria-describedby={field.ariaDescribedBy()}
      aria-invalid={field.ariaInvalid()}
      class={[
        nativeSelectVariants({
          variant: props.variant,
          size: props.size,
          picker: props.picker,
          checkmark: props.checkmark,
        }),
        props.class,
      ]}
    >
      {!props.multiple && rows() === 1 && (
        <button type="button">
          <selectedcontent />
        </button>
      )}
      {placeholder()?.text && (
        <option
          value=""
          class="fern-native-select-placeholder"
          defaultSelected={placeholder()?.disabled}
          disabled={placeholder()?.disabled}
          hidden={placeholder()?.hidden}
        >
          {placeholder()?.icon ? (
            <span class="fern-native-select-placeholder-content">
              {placeholder()?.icon}
              {placeholder()?.text}
            </span>
          ) : (
            placeholder()?.text
          )}
        </option>
      )}
      {props.children}
    </select>
  );
}

import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { omit } from 'solid-js';

const inputVariants = cva('fern-input', {
  variants: {
    variant: {
      outline: null,
      soft: 'fern-input-variant--soft',
    },
    size: {
      sm: 'fern-input-size--sm',
      default: null,
      lg: 'fern-input-size--lg',
    },
  },
  defaultVariants: { variant: 'outline', size: 'default' },
});

export type InputVariant = NonNullable<VariantProps<typeof inputVariants>['variant']>;
export type InputSize = NonNullable<VariantProps<typeof inputVariants>['size']>;

export interface InputProps
  extends Omit<JSX.IntrinsicElements['input'], 'aria-invalid' | 'children' | 'size' | 'type'> {
  'aria-invalid'?: JSX.IntrinsicElements['input']['aria-invalid'] | boolean;
  variant?: InputVariant;
  size?: InputSize | number;
  type?:
    | 'text'
    | 'search'
    | 'email'
    | 'password'
    | 'tel'
    | 'url'
    | 'number'
    | 'date'
    | 'time'
    | 'datetime-local'
    | 'week'
    | 'month';
}

/** A native single-line input for text, numbers, and date or time values. */
export function Input(props: InputProps) {
  const rest = omit(props, 'variant', 'size', 'type', 'class', 'aria-invalid');
  const ariaInvalid = () => {
    const value = props['aria-invalid'];
    return typeof value === 'boolean' ? (value ? 'true' : 'false') : value;
  };

  return (
    <input
      type={props.type ?? 'text'}
      {...rest}
      aria-invalid={ariaInvalid()}
      size={typeof props.size === 'number' ? props.size : undefined}
      class={[
        inputVariants({
          variant: props.variant,
          size: typeof props.size === 'string' ? props.size : undefined,
        }),
        props.class,
      ]}
    />
  );
}

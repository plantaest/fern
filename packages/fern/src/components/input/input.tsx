import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createEffect, omit, useContext } from 'solid-js';
import { FieldContext } from '../field/field-context.js';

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
  const field = useContext(FieldContext);
  const rest = omit(
    props,
    'variant',
    'size',
    'type',
    'class',
    'id',
    'disabled',
    'aria-invalid',
    'aria-describedby',
  );

  if (field) {
    createEffect(
      () => props.id,
      (id) => {
        field.setInputId(id || undefined);
        return () => field.setInputId(undefined);
      },
    );
  }

  const ariaInvalid = () => {
    if (field?.status() === 'error') {
      return 'true';
    }
    const value = props['aria-invalid'];
    return typeof value === 'boolean' ? (value ? 'true' : 'false') : value;
  };

  return (
    <input
      type={props.type ?? 'text'}
      {...rest}
      id={props.id || field?.controlId()}
      disabled={props.disabled || field?.disabled()}
      aria-describedby={
        field
          ? field.describedBy(props['aria-describedby'] || undefined)
          : props['aria-describedby']
      }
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

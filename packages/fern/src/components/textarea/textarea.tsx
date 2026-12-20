import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { omit } from 'solid-js';
import { withStyleVariable } from '../../internal/with-style-variable.js';
import { useFieldControl } from '../field/field-control.js';

const textareaVariants = cva('fern-textarea', {
  variants: {
    variant: {
      outline: null,
      soft: 'fern-textarea-variant--soft',
      ghost: 'fern-textarea-variant--ghost',
    },
    size: {
      sm: 'fern-textarea-size--sm',
      default: null,
      lg: 'fern-textarea-size--lg',
    },
  },
  defaultVariants: { variant: 'outline', size: 'default' },
});

export type TextareaVariant = NonNullable<VariantProps<typeof textareaVariants>['variant']>;
export type TextareaSize = NonNullable<VariantProps<typeof textareaVariants>['size']>;

export interface TextareaProps
  extends Omit<JSX.IntrinsicElements['textarea'], 'aria-invalid' | 'children' | 'rows'> {
  'aria-invalid'?: JSX.IntrinsicElements['textarea']['aria-invalid'] | boolean;
  variant?: TextareaVariant;
  size?: TextareaSize;
  rows?: number;
  autosize?: boolean;
}

/** A native multiline text control that can grow to fit its contents. */
export function Textarea(props: TextareaProps) {
  const field = useFieldControl(props);
  const rest = omit(
    props,
    'variant',
    'size',
    'rows',
    'autosize',
    'style',
    'class',
    'id',
    'disabled',
    'aria-invalid',
    'aria-describedby',
  );

  const rows = () => {
    const count = props.rows ?? 3;
    return Number.isInteger(count) && count > 0 ? count : 3;
  };

  return (
    <textarea
      {...rest}
      id={field.id()}
      disabled={field.disabled()}
      aria-describedby={field.ariaDescribedBy()}
      aria-invalid={field.ariaInvalid()}
      rows={rows()}
      data-autosize={props.autosize ? '' : undefined}
      class={[textareaVariants({ variant: props.variant, size: props.size }), props.class]}
      style={withStyleVariable(props.style, '--fern-textarea-rows', rows())}
    />
  );
}

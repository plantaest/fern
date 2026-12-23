import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { omit } from 'solid-js';

const legendVariants = cva('fern-fieldset-legend', {
  variants: {
    variant: { default: null, label: 'fern-fieldset-legend-variant--label' },
  },
  defaultVariants: { variant: 'default' },
});

export type FieldsetProps = JSX.IntrinsicElements['fieldset'];
export type FieldsetLegendVariant = NonNullable<VariantProps<typeof legendVariants>['variant']>;
export type FieldsetLegendProps = JSX.IntrinsicElements['legend'] & {
  variant?: FieldsetLegendVariant;
};

/** Groups related form controls under a shared name. */
export function Fieldset(props: FieldsetProps) {
  const rest = omit(props, 'class');
  return <fieldset {...rest} class={['fern-fieldset', props.class]} />;
}

export function FieldsetLegend(props: FieldsetLegendProps) {
  const rest = omit(props, 'class', 'variant');
  return <legend {...rest} class={[legendVariants({ variant: props.variant }), props.class]} />;
}

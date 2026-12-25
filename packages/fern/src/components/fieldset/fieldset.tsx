import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createEffect, createSignal, createUniqueId, omit, useContext } from 'solid-js';
import { FieldsetContext } from './fieldset-context.js';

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
  const [legendId, setLegendId] = createSignal<string>();
  return (
    <FieldsetContext value={{ legendId, setLegendId }}>
      <fieldset {...rest} class={['fern-fieldset', props.class]} />
    </FieldsetContext>
  );
}

export function FieldsetLegend(props: FieldsetLegendProps) {
  const rest = omit(props, 'class', 'variant', 'id');
  const fieldset = useContext(FieldsetContext);
  const fallbackId = createUniqueId();
  const id = () => props.id || fallbackId;

  if (fieldset) {
    createEffect(id, (value) => {
      fieldset.setLegendId(value);
      return () => fieldset.setLegendId(undefined);
    });
  }

  return (
    <legend {...rest} id={id()} class={[legendVariants({ variant: props.variant }), props.class]} />
  );
}

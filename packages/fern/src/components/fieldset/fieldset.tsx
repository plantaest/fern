import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';

export type FieldsetProps = JSX.IntrinsicElements['fieldset'];
export type FieldsetLegendProps = JSX.IntrinsicElements['legend'];

/** Groups related form controls under a shared name. */
export function Fieldset(props: FieldsetProps) {
  const rest = omit(props, 'class');
  return <fieldset {...rest} class={['fern-fieldset', props.class]} />;
}

export function FieldsetLegend(props: FieldsetLegendProps) {
  const rest = omit(props, 'class');
  return <legend {...rest} class={['fern-fieldset-legend', props.class]} />;
}

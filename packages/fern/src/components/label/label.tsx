import type { JSX } from '@solidjs/web';
import { omit, useContext } from 'solid-js';
import { FieldContext } from '../field/field-context.js';

export type LabelProps = JSX.IntrinsicElements['label'] & {
  disabled?: boolean;
};

export type LabelRequiredProps = Omit<JSX.IntrinsicElements['span'], 'children' | 'aria-hidden'>;
export type LabelOptionalProps = JSX.IntrinsicElements['bdi'];

/** A native label for a form control. */
export function Label(props: LabelProps) {
  const field = useContext(FieldContext);
  const rest = omit(props, 'for', 'class', 'children', 'disabled');

  return (
    <label
      {...rest}
      for={props.for ?? field?.controlId()}
      class={['fern-label', props.class]}
      data-disabled={props.disabled || field?.disabled() ? '' : undefined}
    >
      {props.children}
    </label>
  );
}

export function LabelRequired(props: LabelRequiredProps) {
  const rest = omit(props, 'class');

  return (
    <span {...rest} class={['fern-label-required', props.class]} aria-hidden="true">
      *
    </span>
  );
}

export function LabelOptional(props: LabelOptionalProps) {
  const rest = omit(props, 'class', 'children');

  return (
    <bdi {...rest} class={['fern-label-optional', props.class]}>
      {props.children ?? '(optional)'}
    </bdi>
  );
}

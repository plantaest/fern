import type { JSX } from '@solidjs/web';
import { createEffect, createUniqueId, useContext } from 'solid-js';
import { FieldContext } from './field-context.js';

type FieldControlProps = Pick<
  JSX.IntrinsicElements['input'],
  'id' | 'disabled' | 'aria-describedby'
> & {
  'aria-invalid'?: JSX.AriaAttributes['aria-invalid'] | boolean;
};

export function useFieldControl(props: FieldControlProps, kind: 'input' | 'group' = 'input') {
  const field = useContext(FieldContext);

  // Multiple groups can share a fieldset, but each needs its own ID.
  const groupId = field && kind === 'group' ? createUniqueId() : undefined;

  if (field && kind === 'input') {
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

  return {
    id: () => props.id || groupId || field?.controlId(),
    disabled: () => props.disabled || field?.disabled(),
    ariaDescribedBy: () =>
      field
        ? field.ariaDescribedBy(props['aria-describedby'] || undefined)
        : props['aria-describedby'],
    ariaInvalid,
  };
}

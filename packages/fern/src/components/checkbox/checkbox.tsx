import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createEffect, createSignal, createUniqueId, omit, useContext } from 'solid-js';
import { CheckboxGroupContext } from '../checkbox-group/checkbox-group-context.js';
import { useFieldControl } from '../field/field-control.js';

const checkboxVariants = cva('fern-checkbox', {
  variants: {
    variant: {
      default: null,
      soft: 'fern-checkbox-variant--soft',
    },
    size: {
      sm: 'fern-checkbox-size--sm',
      default: null,
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

export type CheckboxVariant = NonNullable<VariantProps<typeof checkboxVariants>['variant']>;
export type CheckboxSize = NonNullable<VariantProps<typeof checkboxVariants>['size']>;

export interface CheckboxProps
  extends Omit<
    JSX.IntrinsicElements['input'],
    'type' | 'children' | 'size' | 'value' | 'aria-invalid'
  > {
  variant?: CheckboxVariant;
  size?: CheckboxSize;
  value?: string;
  indeterminate?: boolean;
  parent?: boolean;
  'aria-invalid'?: JSX.AriaAttributes['aria-invalid'] | boolean;
}

/** A native checkbox, optionally managed by a CheckboxGroup. */
export function Checkbox(props: CheckboxProps) {
  const group = useContext(CheckboxGroupContext);
  const field = useFieldControl(props);
  const rest = omit(
    props,
    'variant',
    'size',
    'indeterminate',
    'parent',
    'aria-controls',
    'class',
    'id',
    'ref',
    'name',
    'disabled',
    'aria-invalid',
    'aria-describedby',
    'checked',
    'defaultChecked',
    'onChange',
  );
  const [element, setElement] = createSignal<HTMLInputElement>();
  const value = () => props.value ?? 'on';
  const parent = () => (props.parent ? group?.parent() : undefined);
  const fallbackId = group ? createUniqueId() : undefined;
  const child = () => !props.parent && group?.hasParentValues();
  const id = () => field.id() || (child() ? fallbackId : undefined);

  if (group) {
    createEffect(
      () => {
        const childId = child() && id();
        return childId ? { value: value(), id: childId, disabled: !!field.disabled() } : undefined;
      },
      (item) => item && group.register(item),
    );
  }

  const checked = () => parent()?.checked ?? (group ? group.checked(value()) : props.checked);
  const mixed = () => parent()?.indeterminate ?? props.indeterminate;
  // Native reset restores the group's initial selection or the owner's current value.
  const defaultChecked = () =>
    parent()?.defaultChecked ??
    (group ? group.defaultChecked(value()) : (props.checked ?? props.defaultChecked));

  createEffect(
    () => [element(), mixed()] as const,
    ([node, mixed]) => {
      if (node) {
        node.indeterminate = !!mixed;
      }
    },
  );

  createEffect(
    () => [element(), checked()] as const,
    ([node, selected]) => {
      if (node && selected !== undefined) {
        node.checked = selected;
      }
    },
  );

  const onChange: JSX.ChangeEventHandler<HTMLInputElement, Event> = (event) => {
    const input = event.currentTarget;
    if (parent()) {
      group?.toggleAll();
    } else {
      group?.change(value(), input.checked);
    }
    const handler = props.onChange;
    if (typeof handler === 'function') {
      handler(event);
    } else if (handler) {
      handler[0](handler[1], event);
    }

    // Restore the owner's value if it declined the change.
    if (checked() !== undefined) {
      queueMicrotask(() => {
        if (parent()) {
          input.indeterminate = !!mixed();
        }
        const selected = checked();
        if (selected !== undefined && selected !== input.checked) {
          input.checked = selected;
        }
      });
    }
  };

  return (
    <input
      type="checkbox"
      {...rest}
      defaultChecked={defaultChecked()}
      ref={[setElement, props.ref]}
      id={id()}
      aria-controls={props['aria-controls'] ?? parent()?.controls}
      name={parent() ? undefined : (group?.name() ?? props.name)}
      disabled={field.disabled() || (parent()?.disabled ?? group?.disabled(value()))}
      aria-invalid={field.ariaInvalid()}
      aria-describedby={field.ariaDescribedBy()}
      class={[
        checkboxVariants({
          variant: props.variant ?? group?.variant(),
          size: props.size ?? group?.size(),
        }),
        props.class,
      ]}
      onChange={onChange}
    />
  );
}

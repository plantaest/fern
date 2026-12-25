import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createSignal, omit, untrack, useContext } from 'solid-js';
import type { CheckboxSize, CheckboxVariant } from '../checkbox/checkbox.jsx';
import { FieldContext } from '../field/field-context.js';
import { useFieldControl } from '../field/field-control.js';
import { FieldsetContext, useGroupLabel } from '../fieldset/fieldset-context.js';
import { CheckboxGroupContext, type CheckboxItem } from './checkbox-group-context.js';

type SelectionProps = {
  name?: string;
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  maxSelectedValues?: number;
};

export type CheckboxGroupProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  'role' | 'onChange' | 'aria-invalid'
> & {
  variant?: CheckboxVariant;
  size?: CheckboxSize;
  allValues?: readonly string[];
  disabled?: boolean;
  'aria-invalid'?: JSX.AriaAttributes['aria-invalid'] | boolean;
} & (
    | ({ nested?: false } & SelectionProps)
    | ({ nested: true } & { [K in keyof SelectionProps]?: never })
  );

/** Shares selection and form state across native checkboxes. */
export function CheckboxGroup(props: CheckboxGroupProps) {
  const field = useFieldControl(props, 'group');
  const labelledBy = useGroupLabel(props);
  const outer = useContext(CheckboxGroupContext);
  const shared = () => {
    if (!props.nested) {
      return;
    }
    if (!outer) {
      throw new Error('A nested CheckboxGroup must be inside another CheckboxGroup.');
    }
    return outer;
  };
  const locked = () => !!field.disabled() || !!shared()?.locked();
  const selectionLimit = () => shared()?.limit() ?? props.maxSelectedValues;
  const rest = omit(
    props,
    'nested',
    'name',
    'variant',
    'size',
    'value',
    'allValues',
    'defaultValue',
    'onChange',
    'disabled',
    'maxSelectedValues',
    'aria-invalid',
    'aria-describedby',
    'aria-labelledby',
    'aria-disabled',
    'id',
    'class',
    'ref',
    'children',
  );
  const initial = untrack(() => props.defaultValue ?? []);
  const [selection, setSelection] = createSignal(initial);
  const [element, setElement] = createSignal<HTMLDivElement>();
  const values = () => shared()?.values() ?? props.value ?? selection();
  const defaultChecked = (value: string) =>
    shared()?.defaultChecked(value) ?? (props.value ?? initial).includes(value);
  const checked = (value: string) => values().includes(value);

  function disabled(value: string) {
    const limit = selectionLimit();
    return locked() || (limit !== undefined && values().length >= limit && !checked(value));
  }

  function change(value: string, selected: boolean) {
    if (disabled(value) || selected === checked(value)) {
      return;
    }
    const next = selected ? [...values(), value] : values().filter((item) => item !== value);
    update(next);
  }

  function update(next: string[]) {
    const group = shared();
    if (group) {
      return group.update(next);
    }
    if (props.value === undefined) {
      setSelection(next);
    }
    props.onChange?.(next);
  }

  const [items, setItems] = createSignal<CheckboxItem[]>([]);

  function register(item: CheckboxItem) {
    setItems((list) => [...list, item]);
    return () => setItems((list) => list.filter((entry) => entry !== item));
  }

  createEffect(
    () => ({ group: shared(), children: items(), disabled: locked() }),
    ({ group, children, disabled }) => {
      if (!group) {
        return;
      }
      const cleanup = children.map((item) =>
        group.register(disabled ? { ...item, disabled } : item),
      );
      return () => {
        for (const unregister of cleanup) {
          unregister();
        }
      };
    },
  );

  // Only mounted choices participate. A selection limit must not shrink this set.
  const targets = createMemo(() => {
    const byValue = new Map(items().map((item) => [item.value, item]));
    const enabled: string[] = [];
    const ids: string[] = [];
    for (const value of new Set(props.allValues)) {
      const item = byValue.get(value);
      if (!item || item.disabled) {
        continue;
      }
      enabled.push(value);
      ids.push(item.id);
    }
    return { enabled, controls: ids.join(' ') || undefined };
  });

  const parent = createMemo(() => {
    const { enabled, controls } = targets();
    const selected = new Set(values());
    const count = enabled.filter((value) => selected.has(value)).length;
    const all = enabled.length > 0 && count === enabled.length;
    const limit = selectionLimit();
    return {
      checked: all,
      defaultChecked: enabled.length > 0 && enabled.every(defaultChecked),
      indeterminate: count > 0 && !all,
      disabled:
        locked() ||
        !enabled.length ||
        (!all && limit !== undefined && selected.size + enabled.length - count > limit),
      controls,
    };
  });

  function toggleAll() {
    if (parent().disabled) {
      return;
    }
    const enabled = new Set(targets().enabled);
    const next = parent().checked
      ? values().filter((value) => !enabled.has(value))
      : [...new Set([...values(), ...enabled])];
    update(next);
  }

  createEffect(
    () => (props.nested ? undefined : element()),
    (node) => {
      const form = node?.closest('form');
      if (!form) {
        return;
      }

      function reset(event: Event) {
        // Wait for other listeners to have a chance to cancel the reset.
        queueMicrotask(() => {
          if (!event.defaultPrevented && props.value === undefined) {
            setSelection(initial);
          }
        });
      }

      form.addEventListener('reset', reset);
      return () => form.removeEventListener('reset', reset);
    },
  );

  const context = {
    values,
    update,
    locked,
    limit: selectionLimit,
    hasParentValues: () => props.allValues !== undefined || !!shared()?.hasParentValues(),
    register,
    parent,
    toggleAll,
    name: () => shared()?.name() ?? props.name,
    variant: () => props.variant ?? shared()?.variant(),
    size: () => props.size ?? shared()?.size(),
    checked,
    defaultChecked,
    disabled,
    change,
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: A separate Fieldset can provide the legend and group related controls.
    <div
      {...rest}
      ref={[setElement, props.ref]}
      id={field.id()}
      class={['fern-checkbox-group', props.class]}
      role="group"
      aria-disabled={locked() ? 'true' : props['aria-disabled']}
      aria-invalid={field.ariaInvalid()}
      aria-labelledby={labelledBy()}
      aria-describedby={field.ariaDescribedBy()}
    >
      <FieldContext value={null}>
        <FieldsetContext value={null}>
          <CheckboxGroupContext value={context}>{props.children}</CheckboxGroupContext>
        </FieldsetContext>
      </FieldContext>
    </div>
  );
}

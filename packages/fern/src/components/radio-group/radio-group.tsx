import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  createContext,
  createEffect,
  createSignal,
  createUniqueId,
  omit,
  untrack,
  useContext,
} from 'solid-js';
import { FieldContext } from '../field/field-context.js';
import { useFieldControl } from '../field/field-control.js';
import { FieldsetContext, useGroupLabel } from '../fieldset/fieldset-context.js';

const radioVariants = cva('fern-radio', {
  variants: {
    variant: { default: null, soft: 'fern-radio-variant--soft' },
    size: { sm: 'fern-radio-size--sm', default: null },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

export type RadioVariant = NonNullable<VariantProps<typeof radioVariants>['variant']>;
export type RadioSize = NonNullable<VariantProps<typeof radioVariants>['size']>;

type RadioOptions = {
  variant?: RadioVariant;
  size?: RadioSize;
  required?: boolean;
  disabled?: boolean;
  'aria-invalid'?: JSX.AriaAttributes['aria-invalid'] | boolean;
};

export type RadioGroupProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  'role' | 'onChange' | 'aria-invalid'
> &
  RadioOptions & {
    name?: string;
    value?: string | null;
    defaultValue?: string;
    onChange?: (value: string) => void;
  };

export type RadioProps = Omit<
  JSX.IntrinsicElements['input'],
  'type' | 'children' | 'size' | 'value' | 'aria-invalid'
> &
  RadioOptions & { value: string };

const RadioGroupContext = createContext<{
  name: () => string;
  variant: () => RadioVariant | undefined;
  size: () => RadioSize | undefined;
  disabled: () => boolean | undefined;
  required: () => boolean | undefined;
  checked: (value: string) => boolean | undefined;
  defaultChecked: (value: string) => boolean;
  change: (value: string) => void;
} | null>(null);

/** Shares native radio configuration and reports the newly selected value. */
export function RadioGroup(props: RadioGroupProps) {
  const field = useFieldControl(props, 'group');
  const labelledBy = useGroupLabel(props);
  const fallbackName = `fern-radio-${createUniqueId()}`;
  const initial = untrack(() => props.defaultValue);
  const rest = omit(
    props,
    'name',
    'variant',
    'size',
    'required',
    'disabled',
    'value',
    'defaultValue',
    'onChange',
    'id',
    'class',
    'aria-required',
    'aria-disabled',
    'aria-invalid',
    'aria-describedby',
    'aria-labelledby',
    'children',
  );
  const context = {
    name: () => props.name || fallbackName,
    variant: () => props.variant,
    size: () => props.size,
    disabled: field.disabled,
    required: () => props.required,
    checked: (value: string) => (props.value === undefined ? undefined : props.value === value),
    defaultChecked: (value: string) => initial === value,
    change: (value: string) => props.onChange?.(value),
  };

  return (
    <div
      {...rest}
      id={field.id()}
      class={['fern-radio-group', props.class]}
      role="radiogroup"
      aria-required={props.required ? 'true' : props['aria-required']}
      aria-disabled={field.disabled() ? 'true' : props['aria-disabled']}
      aria-invalid={field.ariaInvalid()}
      aria-labelledby={labelledBy()}
      aria-describedby={field.ariaDescribedBy()}
    >
      <FieldContext value={null}>
        <FieldsetContext value={null}>
          <RadioGroupContext value={context}>{props.children}</RadioGroupContext>
        </FieldsetContext>
      </FieldContext>
    </div>
  );
}

// Only the newly checked radio fires change. If the owner declines it, also
// restore the previously checked peer, including standalone radios with a shared name.
const controlled = new WeakMap<HTMLInputElement, () => boolean | undefined>();

function restoreSelection(input: HTMLInputElement) {
  if (!input.checked || controlled.get(input)?.() !== false) {
    return;
  }
  input.checked = false;
  if (!input.name) {
    return;
  }

  const root = input.getRootNode() as ParentNode;
  const selector = `input[type="radio"][name="${CSS.escape(input.name)}"]`;

  for (const peer of root.querySelectorAll<HTMLInputElement>(selector)) {
    if (peer.form !== input.form || !controlled.get(peer)?.()) {
      continue;
    }
    peer.checked = true;
    return;
  }
}

/** A native radio, optionally managed by a RadioGroup. */
export function Radio(props: RadioProps) {
  const group = useContext(RadioGroupContext);
  const field = useFieldControl(props);
  const rest = omit(
    props,
    'variant',
    'size',
    'class',
    'id',
    'ref',
    'name',
    'disabled',
    'required',
    'value',
    'aria-invalid',
    'aria-describedby',
    'checked',
    'defaultChecked',
    'onChange',
  );
  const [element, setElement] = createSignal<HTMLInputElement>();
  const checked = () => (group ? group.checked(props.value) : props.checked);
  const defaultChecked = () =>
    checked() ?? (group ? group.defaultChecked(props.value) : props.defaultChecked);

  createEffect(
    () => [element(), checked()] as const,
    ([node, selected]) => {
      if (!node || selected === undefined) {
        return;
      }
      controlled.set(node, checked);
      node.checked = selected;
    },
  );

  const onChange: JSX.ChangeEventHandler<HTMLInputElement, Event> = (event) => {
    const input = event.currentTarget;
    if (input.checked) {
      group?.change(props.value);
    }
    const handler = props.onChange;
    if (typeof handler === 'function') {
      handler(event);
    } else if (handler) {
      handler[0](handler[1], event);
    }

    if (checked() !== undefined) {
      queueMicrotask(() => restoreSelection(input));
    }
  };

  return (
    <input
      {...rest}
      type="radio"
      value={props.value}
      ref={[setElement, props.ref]}
      id={field.id()}
      name={group?.name() ?? props.name}
      required={group?.required() || props.required}
      disabled={group?.disabled() || field.disabled()}
      defaultChecked={defaultChecked()}
      aria-invalid={field.ariaInvalid()}
      aria-describedby={field.ariaDescribedBy()}
      class={[
        radioVariants({
          variant: props.variant ?? group?.variant(),
          size: props.size ?? group?.size(),
        }),
        props.class,
      ]}
      onChange={onChange}
    />
  );
}

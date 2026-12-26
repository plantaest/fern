import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createEffect, createSignal, omit } from 'solid-js';
import { callHandler } from '../../internal/call-handler.js';
import { useFieldControl } from '../field/field-control.js';

const switchVariants = cva('fern-switch', {
  variants: {
    size: { sm: 'fern-switch-size--sm', default: null, lg: 'fern-switch-size--lg' },
  },
  defaultVariants: { size: 'default' },
});

export type SwitchSize = NonNullable<VariantProps<typeof switchVariants>['size']>;

export interface SwitchProps
  extends Omit<
    JSX.IntrinsicElements['input'],
    'type' | 'role' | 'children' | 'size' | 'value' | 'aria-checked' | 'aria-invalid'
  > {
  size?: SwitchSize;
  value?: string;
  'aria-invalid'?: JSX.AriaAttributes['aria-invalid'] | boolean;
}

/** A native on/off setting that works independently of checkbox groups. */
export function Switch(props: SwitchProps) {
  const field = useFieldControl(props);
  const rest = omit(
    props,
    'size',
    'class',
    'id',
    'ref',
    'disabled',
    'aria-invalid',
    'aria-describedby',
    'checked',
    'defaultChecked',
    'onChange',
    'onKeyDown',
  );
  const [element, setElement] = createSignal<HTMLInputElement>();

  createEffect(
    () => [element(), props.checked] as const,
    ([input, checked]) => {
      if (input && checked !== undefined) {
        input.checked = checked;
      }
    },
  );

  const onChange: JSX.ChangeEventHandler<HTMLInputElement, Event> = (event) => {
    const input = event.currentTarget;
    callHandler<HTMLInputElement, typeof event>(props.onChange, event);

    // Restore the controlled value if the owner declined the change.
    if (props.checked !== undefined) {
      queueMicrotask(() => {
        const checked = props.checked;
        if (checked !== undefined && checked !== input.checked) {
          input.checked = checked;
        }
      });
    }
  };

  const onKeyDown: JSX.EventHandler<HTMLInputElement, KeyboardEvent> = (event) => {
    callHandler(props.onKeyDown, event);
    if (event.defaultPrevented || event.key !== 'Enter' || event.isComposing) {
      return;
    }

    event.preventDefault();
    if (!event.repeat) {
      event.currentTarget.click();
    }
  };

  return (
    <input
      {...rest}
      type="checkbox"
      // biome-ignore lint/a11y/useAriaPropsForRole: Native checked already exposes the state to assistive technology.
      role="switch"
      ref={[setElement, props.ref]}
      id={field.id()}
      disabled={field.disabled()}
      defaultChecked={props.checked ?? props.defaultChecked}
      aria-invalid={field.ariaInvalid()}
      aria-describedby={field.ariaDescribedBy()}
      class={[switchVariants({ size: props.size }), props.class]}
      onChange={onChange}
      onKeyDown={onKeyDown}
    />
  );
}

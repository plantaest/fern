import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createSignal, omit } from 'solid-js';
import { callHandler } from '../../internal/call-handler.js';
import { type ButtonSize, buttonVariants } from '../button/button.jsx';

const toggleButtonVariants = cva('fern-toggle-button', {
  variants: {
    variant: {
      surface: 'fern-toggle-button-variant--surface',
      ghost: 'fern-toggle-button-variant--ghost',
    },
  },
  defaultVariants: { variant: 'surface' },
});

export type ToggleButtonVariant = NonNullable<VariantProps<typeof toggleButtonVariants>['variant']>;

export interface ToggleButtonProps
  extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed' | 'onChange' | 'type'> {
  'aria-pressed'?: never;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToggleButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
}

/** A button that toggles a persistent pressed state. */
export function ToggleButton(props: ToggleButtonProps) {
  const rest = omit(
    props,
    'variant',
    'size',
    'class',
    'pressed',
    'defaultPressed',
    'onPressedChange',
    'aria-pressed',
    'onClick',
  );
  const [localPressed, setLocalPressed] = createSignal(props.defaultPressed ?? false);
  const pressed = () => props.pressed ?? localPressed();

  const onClick: JSX.EventHandler<HTMLButtonElement, MouseEvent> = (event) => {
    callHandler(props.onClick, event);
    if (props.disabled) {
      return;
    }

    const next = !pressed();
    if (props.pressed === undefined) {
      setLocalPressed(next);
    }
    props.onPressedChange?.(next);
  };

  return (
    <button
      {...rest}
      type="button"
      aria-pressed={pressed() ? 'true' : 'false'}
      data-pressed={pressed() ? '' : undefined}
      data-disabled={props.disabled ? '' : undefined}
      onClick={onClick}
      class={[
        toggleButtonVariants({ variant: props.variant }),
        buttonVariants({ variant: null, action: null, size: props.size }),
        props.class,
      ]}
    />
  );
}

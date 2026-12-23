import { type ComponentProps, dynamic, type ValidComponent } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { createSignal, omit } from 'solid-js';

export const buttonVariants = cva('fern-button', {
  variants: {
    variant: {
      solid: 'fern-button-variant--solid',
      soft: 'fern-button-variant--soft',
      surface: 'fern-button-variant--surface',
      outline: 'fern-button-variant--outline',
      ghost: 'fern-button-variant--ghost',
    },
    action: {
      neutral: 'fern-button-action--neutral',
      progressive: 'fern-button-action--progressive',
      destructive: 'fern-button-action--destructive',
    },
    size: {
      sm: 'fern-button-size--sm',
      default: null,
      lg: 'fern-button-size--lg',
      'icon-sm': 'fern-button-size--icon-sm',
      icon: 'fern-button-size--icon',
      'icon-lg': 'fern-button-size--icon-lg',
    },
  },
  defaultVariants: {
    variant: 'solid',
    action: 'neutral',
    size: 'default',
  },
});

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;
export type ButtonAction = NonNullable<VariantProps<typeof buttonVariants>['action']>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

export type ButtonProps<T extends ValidComponent = 'button'> = Omit<
  ComponentProps<T>,
  'as' | 'type' | 'disabled' | 'tabindex'
> & {
  as?: T;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  tabindex?: number | string;
  variant?: ButtonVariant;
  action?: ButtonAction;
  size?: ButtonSize;
};

/** Action button. Render navigation as an anchor with the as prop. */
export function Button<T extends ValidComponent = 'button'>(props: ButtonProps<T>) {
  const rest = omit(
    props as ButtonProps,
    'as',
    'ref',
    'type',
    'disabled',
    'variant',
    'action',
    'size',
    'class',
  );
  const Root = dynamic(() => props.as ?? 'button');
  const [element, setElement] = createSignal<HTMLElement>();
  // A router component can render an anchor even when its destination prop isn't href.
  const tag = () =>
    typeof props.as === 'function' ? (element()?.localName ?? 'button') : (props.as ?? 'button');
  const native = () => tag() === 'button' || tag() === 'input';
  const link = () =>
    tag() === 'a' && ((props as ButtonProps<'a'>).href != null || element()?.hasAttribute('href'));
  const fallback = () => !native() && !link();

  return (
    <Root
      ref={[setElement, props.ref]}
      type={native() ? (props.type ?? 'button') : undefined}
      disabled={native() ? props.disabled : undefined}
      data-disabled={props.disabled ? '' : undefined}
      aria-disabled={!native() && props.disabled ? 'true' : undefined}
      role={fallback() ? 'button' : undefined}
      tabindex={fallback() && !props.disabled ? 0 : undefined}
      {...rest}
      class={[
        buttonVariants({ variant: props.variant, action: props.action, size: props.size }),
        props.class,
      ]}
    />
  );
}

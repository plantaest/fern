import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { omit } from 'solid-js';

const kbdVariants = cva('fern-kbd', {
  variants: {
    variant: {
      default: null,
      soft: 'fern-kbd-variant--soft',
    },
    size: {
      sm: 'fern-kbd-size--sm',
      default: null,
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

export type KbdVariant = NonNullable<VariantProps<typeof kbdVariants>['variant']>;
export type KbdSize = NonNullable<VariantProps<typeof kbdVariants>['size']>;
export type KbdProps = JSX.HTMLAttributes<HTMLElement> & { variant?: KbdVariant; size?: KbdSize };

/** A label for a keyboard key or shortcut. */
export function Kbd(props: KbdProps) {
  const rest = omit(props, 'variant', 'size', 'class');

  return (
    <kbd
      {...rest}
      class={[kbdVariants({ variant: props.variant, size: props.size }), props.class]}
    />
  );
}

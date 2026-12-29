import type { JSX } from '@solidjs/web';
import { cva, type VariantProps } from 'class-variance-authority';
import { omit } from 'solid-js';
import { callHandler } from '../../internal/call-handler.js';

const addonVariants = cva('fern-input-group-addon', {
  variants: {
    align: {
      'inline-start': 'fern-input-group-addon-align--inline-start',
      'inline-end': 'fern-input-group-addon-align--inline-end',
      'block-start': 'fern-input-group-addon-align--block-start',
      'block-end': 'fern-input-group-addon-align--block-end',
    },
  },
  defaultVariants: { align: 'inline-start' },
});

export type InputGroupProps = JSX.HTMLAttributes<HTMLDivElement>;
export type InputGroupAddonAlign = NonNullable<VariantProps<typeof addonVariants>['align']>;

export interface InputGroupAddonProps extends JSX.HTMLAttributes<HTMLDivElement> {
  align?: InputGroupAddonAlign;
}

const interactive = [
  'input',
  'textarea',
  'select',
  'button',
  'a[href]',
  'label',
  'summary',
  '[contenteditable]',
  '[tabindex]',
  '[role="button"]',
  '[role="link"]',
].join(',');

/** A shared frame around one Input, Textarea or single-select dropdown and its addons. */
export function InputGroup(props: InputGroupProps) {
  const rest = omit(props, 'class', 'onClick');

  const onClick: JSX.EventHandler<HTMLDivElement, MouseEvent> = (event) => {
    const { currentTarget: group, target } = event;
    callHandler(props.onClick, event);

    if (event.defaultPrevented || !(target instanceof Element)) {
      return;
    }

    const action = target.closest(interactive);
    if (action && action !== group && group.contains(action)) {
      return;
    }

    // Let users select and copy static text such as a URL prefix.
    const selection = group.ownerDocument.getSelection();
    if (selection && !selection.isCollapsed && group.contains(selection.anchorNode)) {
      return;
    }

    group
      .querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
        ':scope > :is(.fern-input, .fern-textarea, .fern-native-select:not([multiple], [size])):enabled',
      )
      ?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Clicking the frame only forwards focus to the native control.
    // biome-ignore lint/a11y/useKeyWithClickEvents: The native control is already keyboard accessible.
    <div {...rest} class={['fern-input-group', props.class]} onClick={onClick} />
  );
}

export function InputGroupAddon(props: InputGroupAddonProps) {
  const rest = omit(props, 'align', 'class');

  return <div {...rest} class={[addonVariants({ align: props.align }), props.class]} />;
}

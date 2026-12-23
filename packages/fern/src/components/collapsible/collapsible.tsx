import { type ComponentProps, dynamic, type JSX, type ValidComponent } from '@solidjs/web';
import {
  createContext,
  createEffect,
  createSignal,
  createUniqueId,
  omit,
  useContext,
} from 'solid-js';
import { callHandler } from '../../internal/call-handler.js';

export interface CollapsibleProps extends JSX.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}

export type CollapsibleTriggerProps<T extends ValidComponent = 'button'> = Omit<
  ComponentProps<T>,
  'as' | 'disabled' | 'tabindex' | 'aria-expanded' | 'aria-controls' | 'type'
> & {
  as?: T;
  disabled?: boolean;
  tabindex?: number | string;
  'aria-expanded'?: never;
  'aria-controls'?: never;
  type?: never;
};

export interface CollapsibleContentProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'hidden'> {}

const CollapsibleContext = createContext<{
  open: () => boolean;
  disabled: () => boolean;
  toggle: () => void;
  contentId: () => string;
  setContentId: (id: string | undefined) => void;
}>();

function useCollapsible() {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error('CollapsibleTrigger and CollapsibleContent must be used within a Collapsible.');
  }
  return context;
}

function stateAttributes(open: () => boolean, disabled: () => boolean) {
  return {
    get 'data-expanded'() {
      return open() ? '' : undefined;
    },
    get 'data-closed'() {
      return open() ? undefined : '';
    },
    get 'data-disabled'() {
      return disabled() ? '' : undefined;
    },
  };
}

/** A disclosure that preserves its content when closed. */
export function Collapsible(props: CollapsibleProps) {
  const rest = omit(props, 'class', 'id', 'open', 'defaultOpen', 'onOpenChange', 'disabled');
  const fallbackId = createUniqueId();
  const id = () => props.id || `fern-collapsible-${fallbackId}`;
  const [customId, setContentId] = createSignal<string>();
  const [localOpen, setLocalOpen] = createSignal(props.defaultOpen ?? false);
  const open = () => props.open ?? localOpen();
  const disabled = () => !!props.disabled;
  const contentId = () => customId() || `${id()}-content`;

  function toggle() {
    const next = !open();
    if (props.open === undefined) {
      setLocalOpen(next);
    }
    props.onOpenChange?.(next);
  }

  return (
    <CollapsibleContext value={{ open, disabled, toggle, contentId, setContentId }}>
      <div
        {...rest}
        {...stateAttributes(open, disabled)}
        id={id()}
        class={['fern-collapsible', props.class]}
      />
    </CollapsibleContext>
  );
}

export function CollapsibleTrigger<T extends ValidComponent = 'button'>(
  props: CollapsibleTriggerProps<T>,
) {
  const context = useCollapsible();
  const Trigger = dynamic(() => props.as ?? 'button');
  const trigger = props as CollapsibleTriggerProps;
  const rest = omit(
    trigger,
    'as',
    'class',
    'disabled',
    'onClick',
    'aria-expanded',
    'aria-controls',
  );
  const disabled = () => context.disabled() || !!props.disabled;
  const onClick: JSX.EventHandler<HTMLButtonElement, MouseEvent> = (event) => {
    callHandler(trigger.onClick, event);
    if (!disabled()) {
      context.toggle();
    }
  };

  return (
    <Trigger
      {...rest}
      {...stateAttributes(context.open, disabled)}
      type="button"
      disabled={disabled()}
      aria-expanded={context.open() ? 'true' : 'false'}
      aria-controls={context.open() ? context.contentId() : undefined}
      onClick={onClick}
      class={['fern-collapsible-trigger', props.class]}
    />
  );
}

export function CollapsibleContent(props: CollapsibleContentProps) {
  const context = useCollapsible();
  const rest = omit(props, 'class', 'id');
  createEffect(
    () => props.id,
    (id) => {
      context.setContentId(id || undefined);
      return () => context.setContentId(undefined);
    },
  );

  return (
    <div
      {...rest}
      {...stateAttributes(context.open, context.disabled)}
      id={props.id || context.contentId()}
      hidden={!context.open()}
      class={['fern-collapsible-content', props.class]}
    />
  );
}

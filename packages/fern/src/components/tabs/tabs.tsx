import { I18nProvider, useLocale } from '@kobalte/core/i18n';
import type { PolymorphicProps } from '@kobalte/core/polymorphic';
import {
  Content,
  type TabsTriggerProps as KobalteTriggerProps,
  List,
  Root,
  type TabsRootOptions,
  Trigger,
  useTabsContext,
} from '@kobalte/core/tabs';
import { dynamic, type JSX, type ValidComponent } from '@solidjs/web';
import { cdxIconNext, cdxIconPrevious } from '@wikimedia/codex-icons';
import { cva, type VariantProps } from 'class-variance-authority';
import { createEffect, createSignal, createUniqueId, omit } from 'solid-js';
import { Icon } from '../icon/icon.jsx';

const tabsVariants = cva('fern-tabs', {
  variants: {
    variant: {
      underline: 'fern-tabs-variant--underline',
      segmented: 'fern-tabs-variant--segmented',
    },
    size: {
      sm: 'fern-tabs-size--sm',
      default: null,
      lg: 'fern-tabs-size--lg',
    },
  },
  defaultVariants: { variant: 'underline', size: 'default' },
});

export type TabsVariant = NonNullable<VariantProps<typeof tabsVariants>['variant']>;
export type TabsSize = NonNullable<VariantProps<typeof tabsVariants>['size']>;
export type TabsOrientation = NonNullable<TabsRootOptions['orientation']>;
export type TabsActivationMode = NonNullable<TabsRootOptions['activationMode']>;

export interface TabsProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'onChange'>,
    TabsRootOptions {
  variant?: TabsVariant;
  size?: TabsSize;
}

export type TabsListProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'role' | 'aria-orientation'>;

export type TabsTriggerProps<T extends ValidComponent = 'button'> = PolymorphicProps<
  T,
  KobalteTriggerProps<T> & {
    type?: never;
    role?: never;
    'aria-selected'?: never;
    'aria-controls'?: never;
    'aria-disabled'?: never;
    tabindex?: never;
  }
>;

export interface TabsContentProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'hidden' | 'role' | 'aria-labelledby'> {
  value: string;
  keepMounted?: boolean;
}

function callHandler<T, E extends Event>(
  handler: JSX.EventHandlerUnion<T, E> | undefined,
  event: Parameters<JSX.EventHandler<T, E>>[0],
) {
  if (typeof handler === 'function') {
    handler(event);
  } else if (handler) {
    handler[0](handler[1], event);
  }
}

export function Tabs(props: TabsProps) {
  const rest = omit(props, 'variant', 'size', 'class', 'id', 'value', 'defaultValue', 'onChange');
  const id = createUniqueId();

  return (
    <Root
      {...rest}
      id={props.id || `fern-tabs-${id}`}
      value={props.value === undefined ? undefined : encodeURIComponent(props.value)}
      defaultValue={
        props.defaultValue === undefined ? undefined : encodeURIComponent(props.defaultValue)
      }
      onChange={(key) => props.onChange?.(decodeURIComponent(key))}
      class={[tabsVariants({ variant: props.variant, size: props.size }), props.class]}
    />
  );
}

export function TabsList(props: TabsListProps) {
  const context = useTabsContext();
  const inheritedLocale = useLocale();
  const id = createUniqueId();
  const [list, setList] = createSignal<HTMLDivElement>();
  const [frame, setFrame] = createSignal<HTMLDivElement>();
  const [scroller, setScroller] = createSignal<HTMLDivElement>();
  let backButton: HTMLButtonElement | undefined;
  let forwardButton: HTMLButtonElement | undefined;
  const [overflow, setOverflow] = createSignal(
    { before: false, after: false },
    {
      equals: (previous, next) => previous.before === next.before && previous.after === next.after,
    },
  );
  const rest = omit(props, 'class', 'ref', 'id', 'onFocusIn');
  const listId = () => props.id || `fern-tabs-list-${id}`;
  const horizontal = () => context.orientation() === 'horizontal';
  const direction = () => {
    const element = list();
    return element && getComputedStyle(element).direction === 'rtl' ? 'rtl' : 'ltr';
  };

  function updateOverflow() {
    const scrollport = scroller();
    const container = frame();
    if (!scrollport || !container || !horizontal()) {
      setOverflow({ before: false, after: false });
      return;
    }

    const maxOffset = scrollport.scrollWidth - scrollport.clientWidth;
    const offset = Math.abs(scrollport.scrollLeft);
    const before = maxOffset > 1 && offset > 1;
    const after = offset < maxOffset - 1;
    const active = container.ownerDocument.activeElement;
    setOverflow({ before, after });

    if ((!before && active === backButton) || (!after && active === forwardButton)) {
      // Move focus away from a scroll button as it becomes unavailable.
      requestAnimationFrame(() => {
        const document = container.ownerDocument;
        if (
          (document.activeElement !== document.body && document.activeElement !== active) ||
          !container.isConnected
        ) {
          return;
        }

        const target = overflow().before
          ? backButton
          : overflow().after
            ? forwardButton
            : list()?.querySelector<HTMLElement>('[role="tab"][tabindex="0"]');
        target?.focus({ preventScroll: true });
      });
    }
  }

  createEffect(
    () => [frame(), scroller(), list()] as const,
    ([container, scrollport, tabList]) => {
      if (!container || !scrollport || !tabList || typeof ResizeObserver === 'undefined') {
        return;
      }

      const observer = new ResizeObserver(updateOverflow);
      observer.observe(container);
      observer.observe(scrollport);
      observer.observe(tabList);

      return () => observer.disconnect();
    },
  );

  createEffect(horizontal, () => updateOverflow());

  function scrollPadding(scrollport: HTMLDivElement) {
    const style = getComputedStyle(scrollport);
    return {
      left: Number.parseFloat(style.scrollPaddingLeft) || 0,
      right: Number.parseFloat(style.scrollPaddingRight) || 0,
    };
  }

  function scrollTabs(edge: 'before' | 'after') {
    const scrollport = scroller();
    if (!scrollport || !overflow()[edge]) {
      return;
    }

    const padding = scrollPadding(scrollport);
    const visibleWidth = scrollport.clientWidth - padding.left - padding.right;
    const sign = (edge === 'after' ? 1 : -1) * (direction() === 'rtl' ? -1 : 1);
    scrollport.scrollBy({ left: Math.max(1, visibleWidth * 0.8) * sign });
  }

  const revealFocusedTab: JSX.EventHandler<HTMLDivElement, FocusEvent> = (event) => {
    callHandler(props.onFocusIn, event);

    const scrollport = scroller();
    const tab = event.target;
    if (
      !horizontal() ||
      !scrollport ||
      !(tab instanceof HTMLElement) ||
      tab.getAttribute('role') !== 'tab' ||
      tab.closest('[role="tablist"]') !== event.currentTarget ||
      scrollport.scrollWidth <= scrollport.clientWidth
    ) {
      return;
    }

    const bounds = scrollport.getBoundingClientRect();
    const item = tab.getBoundingClientRect();
    const padding = scrollPadding(scrollport);
    const left = bounds.left + padding.left;
    const right = bounds.right - padding.right;
    if (item.left < left) {
      scrollport.scrollBy({ left: item.left - left });
    } else if (item.right > right) {
      scrollport.scrollBy({ left: item.right - right });
    }
  };

  function locale() {
    const element = list();
    const direction = element && getComputedStyle(element).direction;
    if (!direction || direction === inheritedLocale.direction()) {
      return inheritedLocale.locale();
    }

    // Kobalte derives keyboard direction from locale. The override is local to the list.
    return direction === 'rtl' ? 'ar' : 'en';
  }

  return (
    <I18nProvider locale={locale()}>
      <div
        class="fern-tabs-list-frame"
        data-orientation={context.orientation()}
        dir={props.dir}
        ref={setFrame}
      >
        <button
          class="fern-tabs-scroll-button"
          data-edge="before"
          data-visible={horizontal() && overflow().before ? '' : undefined}
          inert={!horizontal() || !overflow().before}
          aria-hidden={!horizontal() || !overflow().before ? 'true' : undefined}
          type="button"
          aria-label="Scroll tabs backward"
          aria-controls={listId()}
          ref={backButton}
          onClick={() => scrollTabs('before')}
        >
          <Icon icon={cdxIconPrevious} />
        </button>

        <div
          class="fern-tabs-list-scroller"
          data-overflow-before={overflow().before ? '' : undefined}
          data-overflow-after={overflow().after ? '' : undefined}
          ref={setScroller}
          onScroll={updateOverflow}
        >
          <List
            {...rest}
            id={listId()}
            ref={[setList, props.ref]}
            class={['fern-tabs-list', props.class]}
            onFocusIn={revealFocusedTab}
          />
        </div>

        <button
          class="fern-tabs-scroll-button"
          data-edge="after"
          data-visible={horizontal() && overflow().after ? '' : undefined}
          inert={!horizontal() || !overflow().after}
          aria-hidden={!horizontal() || !overflow().after ? 'true' : undefined}
          type="button"
          aria-label="Scroll tabs forward"
          aria-controls={listId()}
          ref={forwardButton}
          onClick={() => scrollTabs('after')}
        >
          <Icon icon={cdxIconNext} />
        </button>
      </div>
    </I18nProvider>
  );
}

export function TabsTrigger<T extends ValidComponent = 'button'>(props: TabsTriggerProps<T>) {
  const context = useTabsContext();
  const linkProps = props as TabsTriggerProps<'a'>;
  const isLink = () => props.as === 'a' || linkProps.href !== undefined;
  const isDisabled = () => context.isDisabled() || props.disabled;
  const rest = omit(props as TabsTriggerProps, 'as', 'class', 'children', 'value');

  function LinkTarget(props: JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { disabled?: boolean }) {
    const Link = dynamic(() => (isDisabled() ? 'a' : (linkProps.as ?? 'a')));
    const rest = omit(props, 'type', 'disabled', 'href', 'onClick', 'onPointerDown', 'onKeyDown');

    return (
      <Link
        {...rest}
        href={isDisabled() ? undefined : props.href}
        onPointerDown={isDisabled() ? undefined : linkProps.onPointerDown}
        onClick={(event: Parameters<JSX.EventHandler<HTMLAnchorElement, MouseEvent>>[0]) => {
          if (isDisabled()) {
            return;
          }

          // Modified and auxiliary clicks keep their native browser behavior.
          const modifiedClick =
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
          callHandler(modifiedClick ? linkProps.onClick : props.onClick, event);
        }}
        onKeyDown={(event: Parameters<JSX.EventHandler<HTMLAnchorElement, KeyboardEvent>>[0]) => {
          callHandler(linkProps.onKeyDown, event);
          // Enter dispatches a native click. Space uses the same path so selection is requested once.
          if (
            !isDisabled() &&
            !event.defaultPrevented &&
            event.key === ' ' &&
            event.currentTarget.hasAttribute('href')
          ) {
            event.preventDefault();
            if (!event.repeat) {
              event.currentTarget.click();
            }
          }
        }}
      />
    );
  }

  const target = () => (isLink() ? LinkTarget : (props.as ?? 'button'));

  return (
    <Trigger
      {...rest}
      as={target() as 'button'}
      type="button"
      value={encodeURIComponent(props.value)}
      // Kobalte scrolls its data-key into view even when the list has never received focus.
      data-key={undefined}
      class={['fern-tabs-trigger', props.class]}
    >
      <span class="fern-tabs-trigger-label">{props.children}</span>
    </Trigger>
  );
}

export function TabsContent(props: TabsContentProps) {
  const context = useTabsContext();
  const rest = omit(props, 'class', 'keepMounted', 'id', 'value');
  const key = () => encodeURIComponent(props.value);

  return (
    <Content
      {...rest}
      id={props.id || undefined}
      value={key()}
      forceMount={props.keepMounted}
      hidden={context.listState().selectedKey() !== key()}
      class={['fern-tabs-content', props.class]}
    />
  );
}

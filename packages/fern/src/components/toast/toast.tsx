import type { JSX } from '@solidjs/web';
import {
  cdxIconAlert,
  cdxIconClose,
  cdxIconError,
  cdxIconInfoFilled,
  cdxIconSuccess,
  type Icon as IconData,
} from '@wikimedia/codex-icons';
import { cva } from 'class-variance-authority';
import {
  createContext,
  createEffect,
  createMemo,
  createSignal,
  For,
  omit,
  onCleanup,
  Show,
  useContext,
} from 'solid-js';
import { Button } from '../button/button.jsx';
import { Icon } from '../icon/icon.jsx';
import { Spinner } from '../spinner/spinner.jsx';
import {
  getToastStore,
  type ToastEntry,
  type ToastManager,
  type ToastPlacement,
  type ToastType,
  toast,
} from './toast-manager.js';
import { createToastStackMotion } from './toast-motion.js';

export type {
  ToastCloseReason,
  ToastManager,
  ToastOptions,
  ToastPlacement,
  ToastPromiseOptions,
  ToastType,
  ToastUpdate,
} from './toast-manager.js';
export { createToastManager, toast } from './toast-manager.js';

const toastVariants = cva('fern-toast', {
  variants: {
    type: {
      notice: 'fern-toast-type--notice',
      success: 'fern-toast-type--success',
      warning: 'fern-toast-type--warning',
      error: 'fern-toast-type--error',
    },
  },
});

const toastIcons = {
  notice: cdxIconInfoFilled,
  success: cdxIconSuccess,
  warning: cdxIconAlert,
  error: cdxIconError,
};

const exitDuration = 140;
const defaultMaxVisible = 5;

const placementsByEdge = [
  ['top-start', 'top', 'top-end'],
  ['bottom-start', 'bottom', 'bottom-end'],
] as const;

export interface ToastRenderItem {
  readonly id: string;
  readonly title: string | undefined;
  readonly message: string | undefined;
  readonly type: ToastType;
  readonly loading: boolean;
  readonly action: { label: string } | undefined;
}

export interface ToastProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  toast: ToastRenderItem;
  icon?: IconData;
}

export interface ToastProviderProps extends Omit<JSX.HTMLAttributes<HTMLElement>, 'children'> {
  manager?: ToastManager;
  placement?: ToastPlacement;
  maxVisible?: number;
  closeButtonLabel?: string;
  renderToast?: (toast: ToastRenderItem) => JSX.Element;
}

const ToastControls = createContext<{
  close: () => void;
  closeButtonLabel: () => string;
  runAction: () => void;
}>();

export function Toast(props: ToastProps) {
  const controls = useContext(ToastControls);
  if (!controls) {
    throw new Error('Toast must be rendered by ToastProvider.');
  }
  const rest = omit(props, 'toast', 'icon', 'class');

  return (
    <div {...rest} class={[toastVariants({ type: props.toast.type }), props.class]}>
      <span class="fern-toast-indicator">
        <Show
          when={props.toast.loading}
          fallback={<Icon icon={props.icon ?? toastIcons[props.toast.type]} />}
        >
          <Spinner aria-hidden="true" />
        </Show>
      </span>
      <div class="fern-toast-content">
        <Show when={props.toast.title}>
          <div class="fern-toast-title">
            <bdi>{props.toast.title}</bdi>
          </div>
        </Show>
        <Show when={props.toast.message}>
          <div class="fern-toast-message">
            <bdi>{props.toast.message}</bdi>
          </div>
        </Show>
      </div>
      <Show when={props.toast.action}>
        <Button class="fern-toast-action" variant="ghost" size="sm" onClick={controls.runAction}>
          {props.toast.action?.label}
        </Button>
      </Show>
      <Button
        class="fern-toast-close"
        variant="ghost"
        size="icon-sm"
        aria-label={controls.closeButtonLabel()}
        onClick={controls.close}
      >
        <Icon icon={cdxIconClose} />
      </Button>
    </div>
  );
}

interface ToastSlotProps {
  entry: ToastEntry;
  exiting: boolean;
  documentHidden: boolean;
  closeButtonLabel: string;
  renderToast?: ToastProviderProps['renderToast'];
  close: (reason: 'close' | 'timeout') => void;
  runAction: () => void;
}

function ToastSlot(props: ToastSlotProps) {
  const [hovered, setHovered] = createSignal(false);
  const [focused, setFocused] = createSignal(false);
  let revision: number | undefined;
  let remaining = 0;

  createEffect(
    () => ({
      revision: props.entry.timerRevision,
      duration: props.entry.options.duration,
      paused: hovered() || focused() || props.documentHidden,
      stopped: props.exiting || props.entry.options.loading,
    }),
    (state) => {
      if (state.revision !== revision) {
        revision = state.revision;
        const duration = state.duration;
        remaining = duration && duration > 0 ? duration : Number.NaN;
      }
      if (state.stopped || state.paused || !Number.isFinite(remaining)) {
        return;
      }
      const started = Date.now();
      let timer: ReturnType<typeof setTimeout>;
      function schedule() {
        const delay = Math.max(0, remaining - (Date.now() - started));
        timer = setTimeout(
          delay > 2_147_483_647 ? schedule : () => props.close('timeout'),
          Math.min(delay, 2_147_483_647),
        );
      }
      schedule();

      return () => {
        clearTimeout(timer);
        remaining = Math.max(0, remaining - (Date.now() - started));
      };
    },
  );

  const item: ToastRenderItem = {
    get id() {
      return props.entry.id;
    },
    get title() {
      return props.entry.options.title;
    },
    get message() {
      return props.entry.options.message;
    },
    get type() {
      return props.entry.options.type ?? 'notice';
    },
    get loading() {
      return props.entry.options.loading ?? false;
    },
    get action() {
      return props.entry.options.action;
    },
  };
  const controls = {
    close: () => props.close('close'),
    closeButtonLabel: () => props.closeButtonLabel,
    runAction: () => props.runAction(),
  };

  return (
    <li
      class="fern-toast-slot"
      data-toast-key={props.entry.key}
      data-exiting={props.exiting ? '' : undefined}
      inert={props.exiting}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusIn={() => setFocused(true)}
      onFocusOut={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
          setFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.defaultPrevented) {
          event.stopPropagation();
          controls.close();
        }
      }}
    >
      <ToastControls value={controls}>
        {props.renderToast ? props.renderToast(item) : <Toast toast={item} />}
      </ToastControls>
    </li>
  );
}

function getFocusRoot(element: HTMLElement): Document | ShadowRoot {
  const doc = element.ownerDocument;
  const root = element.getRootNode();
  const ShadowRoot = doc.defaultView?.ShadowRoot;
  return ShadowRoot && root instanceof ShadowRoot ? root : doc;
}

export function ToastProvider(props: ToastProviderProps) {
  const rest = omit(
    props,
    'manager',
    'placement',
    'maxVisible',
    'closeButtonLabel',
    'renderToast',
    'class',
    'aria-label',
    'ref',
  );
  const [viewport, setViewport] = createSignal<HTMLElement>();
  const [attached, setAttached] = createSignal(false);
  const [documentHidden, setDocumentHidden] = createSignal(false);
  const [exiting, setExiting] = createSignal<readonly ToastEntry[]>([]);
  const [announcements, setAnnouncements] = createSignal<readonly { text: string }[]>([]);
  const exitTimers = new Map<number, ReturnType<typeof setTimeout>>();
  const stackMotions = new Map<ToastPlacement, ReturnType<typeof createToastStackMotion>>();
  let previousFocus: HTMLElement | undefined;
  let removedFocus: { control: Element; list: Element | null } | undefined;
  let announced = new Map<number, { text: string; revision: number }>();
  const store = () => getToastStore(props.manager ?? toast);
  const limit = () => {
    const value = props.maxVisible ?? defaultMaxVisible;
    return Number.isSafeInteger(value) && value > 0 ? value : defaultMaxVisible;
  };
  const visible = createMemo(() =>
    attached()
      ? store()
          .entries()
          .slice(0, Math.max(0, limit() - exiting().length))
      : [],
  );
  const shown = createMemo(() => [...visible(), ...exiting()].sort((a, b) => a.key - b.key));
  const stacks = createMemo(() => {
    const groups = new Map<ToastPlacement, number[]>();
    for (const entry of shown()) {
      const placement = entry.placement ?? 'bottom';
      const keys = groups.get(placement) ?? [];
      keys.push(entry.key);
      groups.set(placement, keys);
    }
    return groups;
  });

  function captureStacks() {
    for (const motion of stackMotions.values()) {
      motion.capture();
    }
  }

  createEffect(
    () => [viewport(), store()] as const,
    ([element, current]) => {
      if (!element) {
        return;
      }
      const doc = element.ownerDocument;
      const detach = current.attach({
        limit: () => Math.max(0, limit() - exitTimers.size),
        defaultPlacement: () => props.placement ?? 'bottom',
        beforeChange: captureStacks,
        beforeRemove(keys) {
          const active = getFocusRoot(element).activeElement;
          const slot = active?.closest('[data-toast-key]');
          if (
            active &&
            slot &&
            element.contains(slot) &&
            keys.includes(Number(slot.getAttribute('data-toast-key')))
          ) {
            removedFocus = { control: active, list: slot.parentElement };
          }

          if (!doc.defaultView?.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) {
            return;
          }
          const leaving = visible().filter(
            (entry) => keys.includes(entry.key) && !exitTimers.has(entry.key),
          );
          if (leaving.length === 0) {
            return;
          }
          setExiting((items) => [...items, ...leaving]);
          for (const entry of leaving) {
            exitTimers.set(
              entry.key,
              setTimeout(() => {
                exitTimers.delete(entry.key);
                captureStacks();
                setExiting((items) => items.filter((item) => item.key !== entry.key));
              }, exitDuration),
            );
          }
        },
      });
      if (!detach) {
        return;
      }

      const updateVisibility = () => setDocumentHidden(doc.hidden);
      updateVisibility();
      doc.addEventListener('visibilitychange', updateVisibility);
      setAttached(true);

      return () => {
        doc.removeEventListener('visibilitychange', updateVisibility);
        for (const timer of exitTimers.values()) {
          clearTimeout(timer);
        }
        exitTimers.clear();
        detach();
        setExiting([]);
        setAttached(false);
        previousFocus = undefined;
        removedFocus = undefined;
      };
    },
  );

  createEffect(shown, () => {
    for (const motion of stackMotions.values()) {
      motion.play();
    }
  });

  createEffect(
    () => [visible(), viewport()] as const,
    ([entries, element]) => {
      const next = new Map<number, { text: string; revision: number }>();
      const messages: { text: string }[] = [];
      for (const entry of entries) {
        const { title, message } = entry.options;
        const text = [title, message].filter(Boolean).join('\n');
        const previous = announced.get(entry.key);
        if (previous?.text !== text || previous.revision !== entry.revision) {
          messages.push({ text });
        }
        next.set(entry.key, { text, revision: entry.revision });
      }
      announced = next;
      if (messages.length > 0) {
        setAnnouncements(messages);
      }

      if (element && removedFocus) {
        const doc = element.ownerDocument;
        const active = getFocusRoot(element).activeElement;
        if (active === removedFocus.control || doc.activeElement === doc.body) {
          const selector = '.fern-toast-slot:not([data-exiting]) button:not(:disabled)';
          const sameList = removedFocus.list?.isConnected ? removedFocus.list : undefined;
          const control =
            sameList?.querySelector<HTMLElement>(selector) ??
            element.querySelector<HTMLElement>(selector);
          (control ?? previousFocus)?.focus({ preventScroll: true });
        }
        removedFocus = undefined;
      }
    },
  );

  function renderStack(placement: ToastPlacement) {
    onCleanup(() => {
      stackMotions.get(placement)?.dispose();
      stackMotions.delete(placement);
    });
    return (
      <ol
        class="fern-toast-list"
        data-placement={placement}
        ref={(list) => {
          stackMotions.set(placement, createToastStackMotion(list));
        }}
      >
        <For each={stacks().get(placement)}>{renderSlot}</For>
      </ol>
    );
  }

  function renderSlot(key: number) {
    const entry = () => shown().find((item) => item.key === key);
    const close = (reason: 'close' | 'timeout') => store().remove([key], reason);
    return (
      <Show when={entry()}>
        {(current) => (
          <ToastSlot
            entry={current()}
            exiting={exiting().some((item) => item.key === key)}
            documentHidden={documentHidden()}
            closeButtonLabel={props.closeButtonLabel?.trim() || 'Close'}
            renderToast={props.renderToast}
            close={close}
            runAction={() => store().runAction(key, current().revision)}
          />
        )}
      </Show>
    );
  }

  return (
    <section
      {...rest}
      ref={[setViewport, props.ref]}
      class={['fern-toast-viewport', props.class]}
      aria-label={props['aria-label'] ?? 'Notifications'}
    >
      <div class="fern-toast-announcer" role="status" aria-live="polite" aria-atomic="false">
        <For each={announcements()}>{(message) => <div>{message.text}</div>}</For>
      </div>
      <For each={placementsByEdge}>
        {(placements) => {
          const active = () => placements.filter((placement) => stacks().has(placement));
          return (
            <Show when={active().length > 0}>
              <div
                class="fern-toast-edge"
                data-edge={placements[1]}
                onFocusIn={(event) => {
                  const target = event.relatedTarget;
                  if (target instanceof HTMLElement && !viewport()?.contains(target)) {
                    previousFocus = target;
                  }
                }}
              >
                <For each={active()}>{renderStack}</For>
              </div>
            </Show>
          );
        }}
      </For>
    </section>
  );
}

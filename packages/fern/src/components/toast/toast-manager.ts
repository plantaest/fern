import { isServer } from '@solidjs/web';
import { createSignal, untrack } from 'solid-js';
import type { MessageType } from '../message/message.jsx';

export type ToastType = MessageType;
export type ToastCloseReason = 'close' | 'timeout' | 'action' | 'programmatic';
export type ToastPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end';

type ToastContent = { title: string; message?: string } | { title?: string; message: string };

interface ToastFields {
  id?: string;
  type?: ToastType;
  duration?: number;
  loading?: boolean;
  action?: { label: string; onClick: () => void };
  onClose?: (reason: ToastCloseReason) => void;
}

export type ToastOptions = ToastContent & ToastFields & { placement?: ToastPlacement };
export type ToastUpdate = Partial<Omit<ToastFields, 'id'> & { title: string; message: string }>;

type PromiseResult = ToastContent & Omit<ToastFields, 'id' | 'loading'>;

export interface ToastPromiseOptions<T> {
  id?: string;
  placement?: ToastPlacement;
  loading: ToastContent & Omit<ToastFields, 'id' | 'loading' | 'duration'>;
  success: PromiseResult | ((value: T) => PromiseResult);
  error: PromiseResult | ((reason: unknown) => PromiseResult);
}

export interface ToastManager {
  create(options: ToastOptions): string;
  update(id: string, patch: ToastUpdate): void;
  promise<T>(promise: PromiseLike<T>, options: ToastPromiseOptions<T>): string;
  dismiss(id: string): void;
  clearQueue(): void;
  clear(): void;
}

export interface ToastEntry {
  id: string;
  key: number;
  revision: number;
  timerRevision: number;
  placement?: ToastPlacement;
  options: ToastOptions;
}

interface ToastView {
  limit: () => number;
  defaultPlacement: () => ToastPlacement;
  beforeChange: () => void;
  beforeRemove: (keys: readonly number[]) => void;
}

interface ToastStore {
  entries: () => readonly ToastEntry[];
  remove: (keys: readonly number[], reason: ToastCloseReason) => void;
  runAction: (key: number, revision: number) => void;
  attach: (view: ToastView) => (() => void) | undefined;
}

const stores = new WeakMap<ToastManager, ToastStore>();
let nextKey = 0;

export function getToastStore(manager: ToastManager) {
  const store = stores.get(manager);
  if (!store) {
    throw new Error('ToastProvider requires a manager created by createToastManager().');
  }
  return store;
}

function hasContent(options: { title?: string; message?: string }) {
  return Boolean(options.title?.trim() || options.message?.trim());
}

export function createToastManager(): ToastManager {
  let entries: ToastEntry[] = [];
  let nextId = 0;
  let view: ToastView | undefined;
  const runningActions = new Set<number>();
  const [snapshot, setSnapshot] = createSignal<readonly ToastEntry[]>([]);

  function publish(next: ToastEntry[]) {
    view?.beforeChange();
    entries = next;
    setSnapshot(next);
  }

  function upsert(options: ToastOptions, id: string) {
    if (!hasContent(options)) {
      throw new Error('A toast requires a title or message.');
    }
    const previous = entries.find((entry) => entry.id === id);
    const entry = {
      id,
      key: previous?.key ?? ++nextKey,
      revision: (previous?.revision ?? 0) + 1,
      timerRevision: (previous?.timerRevision ?? 0) + 1,
      placement:
        previous?.placement ?? options.placement ?? (view && untrack(view.defaultPlacement)),
      options: { ...options, id },
    };
    publish(
      previous ? entries.map((item) => (item === previous ? entry : item)) : [...entries, entry],
    );
    return entry;
  }

  function remove(keys: readonly number[], reason: ToastCloseReason) {
    const removed = entries.filter((entry) => keys.includes(entry.key));
    if (removed.length === 0) {
      return;
    }
    view?.beforeRemove(keys);
    publish(entries.filter((entry) => !keys.includes(entry.key)));
    for (const entry of removed) {
      entry.options.onClose?.(reason);
    }
  }

  function allocateId() {
    let id: string;
    do {
      id = `fern-toast-${++nextId}`;
    } while (entries.some((entry) => entry.id === id));
    return id;
  }

  const manager: ToastManager = {
    create(options) {
      if (isServer) {
        return options.id ?? '';
      }
      return upsert(options, options.id ?? allocateId()).id;
    },
    update(id, patch) {
      const previous = entries.find((entry) => entry.id === id);
      if (!previous) {
        return;
      }
      const options = { ...previous.options, ...patch } as ToastOptions;
      if (!hasContent(options)) {
        throw new Error('A toast requires a title or message.');
      }
      const restart = 'duration' in patch || options.loading !== previous.options.loading;
      publish(
        entries.map((entry) =>
          entry === previous
            ? { ...entry, options, timerRevision: entry.timerRevision + Number(restart) }
            : entry,
        ),
      );
    },
    promise(promise, options) {
      if (isServer) {
        return options.id ?? '';
      }
      const { key, revision, id } = upsert(
        { ...options.loading, placement: options.placement, loading: true, duration: undefined },
        options.id ?? allocateId(),
      );

      function settle<V>(
        result: PromiseResult | ((value: V) => PromiseResult),
        value: V,
        type: ToastType,
      ) {
        const isPending = () =>
          entries.some(
            (entry) => entry.key === key && entry.revision === revision && entry.options.loading,
          );
        if (!isPending()) {
          return;
        }

        let outcome: PromiseResult;
        try {
          outcome = typeof result === 'function' ? result(value) : result;
          if (!hasContent(outcome)) {
            throw new Error('A toast requires a title or message.');
          }
        } catch (error) {
          if (isPending()) {
            remove([key], 'programmatic');
          }
          throw error;
        }
        if (isPending()) {
          upsert({ onClose: options.loading.onClose, type, ...outcome, loading: false }, id);
        }
      }

      void Promise.resolve(promise)
        .then(
          (value) => settle(options.success, value, 'success'),
          (reason: unknown) => settle(options.error, reason, 'error'),
        )
        .catch((error: unknown) => {
          // A formatter failure should be reported without leaving a permanent loading item.
          if (typeof globalThis.reportError === 'function') {
            globalThis.reportError(error);
          } else {
            console.error(error);
          }
        });
      return id;
    },
    dismiss(id) {
      remove(
        entries.filter((entry) => entry.id === id).map((entry) => entry.key),
        'programmatic',
      );
    },
    clearQueue() {
      remove(
        entries.slice(view ? untrack(view.limit) : 0).map((entry) => entry.key),
        'programmatic',
      );
    },
    clear() {
      remove(
        entries.map((entry) => entry.key),
        'programmatic',
      );
    },
  };

  stores.set(manager, {
    entries: snapshot,
    remove,
    runAction(key, revision) {
      const current = () =>
        entries.find((entry) => entry.key === key && entry.revision === revision);
      const action = current()?.options.action;
      if (!action || runningActions.has(key)) {
        return;
      }

      runningActions.add(key);
      try {
        action.onClick();
        if (current()) {
          remove([key], 'action');
        }
      } finally {
        runningActions.delete(key);
      }
    },
    attach(current) {
      if (view) {
        return undefined;
      }
      view = current;
      if (entries.length > 0) {
        const placement = untrack(current.defaultPlacement);
        publish(entries.map((entry) => (entry.placement ? entry : { ...entry, placement })));
      }
      return () => {
        view = undefined;
        publish([]);
      };
    },
  });
  return manager;
}

export const toast = createToastManager();

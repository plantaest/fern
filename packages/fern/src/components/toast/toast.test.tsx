import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { createToastManager, Toast, ToastProvider, toast } from './toast';

const cleanups: (() => void)[] = [];

function deferredNumber() {
  let resolve: (value: number) => void = () => {};
  let reject: (reason: unknown) => void = () => {};
  const promise = new Promise<number>((fulfill, fail) => {
    resolve = fulfill;
    reject = fail;
  });
  return { promise, resolve, reject };
}

function mount(view: Parameters<typeof render>[0]) {
  const host = document.createElement('div');
  document.body.append(host);
  const dispose = render(view, host);
  cleanups.push(() => {
    dispose();
    host.remove();
  });
  flush();
  return host;
}

function contents(host: HTMLElement) {
  return [...host.querySelectorAll('.fern-toast-message')].map((item) => item.textContent);
}

beforeEach(() => {
  // Keep dismissals synchronous unless the test opts into motion.
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
});

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup();
  }
  toast.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it('shows five toasts from the default manager and isolates custom managers', () => {
  const manager = createToastManager();
  const shared = mount(() => <ToastProvider />);
  const custom = mount(() => (
    <ToastProvider
      manager={manager}
      placement="top-start"
      closeButtonLabel="Dismiss notification"
      renderToast={(item) => <Toast class="custom" toast={item} />}
    />
  ));

  for (const index of [1, 2, 3, 4, 5, 6]) {
    toast.create({ message: `Shared ${index}` });
  }
  manager.create({ title: 'Custom', message: 'Separate', type: 'success' });
  flush();

  expect(contents(shared)).toEqual(['Shared 1', 'Shared 2', 'Shared 3', 'Shared 4', 'Shared 5']);
  expect(contents(custom)).toEqual(['Separate']);
  expect(custom.querySelector('.fern-toast-title')?.textContent).toBe('Custom');
  expect(custom.querySelector('.fern-toast.fern-toast-type--success.custom')).toBeTruthy();
  expect(custom.querySelector('ol')?.dataset.placement).toBe('top-start');
  expect(custom.querySelector('button')?.getAttribute('aria-label')).toBe('Dismiss notification');
});

it('shows FIFO up to the current limit and clears only the selected queue', () => {
  const manager = createToastManager();
  const [limit, setLimit] = createSignal(2);
  const host = mount(() => <ToastProvider manager={manager} maxVisible={limit()} />);
  const onClose = vi.fn();

  const first = manager.create({ message: 'First' });
  manager.create({ message: 'Second' });
  manager.create({ message: 'Third' });
  flush();
  expect(contents(host)).toEqual(['First', 'Second']);

  manager.dismiss(first);
  flush();
  expect(contents(host)).toEqual(['Second', 'Third']);

  setLimit(1);
  flush();
  manager.create({ message: 'Fourth', onClose });
  manager.clearQueue();
  flush();

  expect(contents(host)).toEqual(['Second']);
  expect(onClose).toHaveBeenCalledExactlyOnceWith('programmatic');
  manager.clear();
  flush();
  expect(contents(host)).toEqual([]);
});

it('shares the queue across placements and keeps existing toasts in place', () => {
  const manager = createToastManager();
  const [placement, setPlacement] = createSignal<'top' | 'bottom'>('bottom');
  const first = manager.create({ message: 'First' });
  const host = mount(() => (
    <ToastProvider manager={manager} placement={placement()} maxVisible={2} />
  ));
  const bottom = host.querySelector('ol[data-placement="bottom"]');
  const original = bottom?.firstElementChild;

  setPlacement('top');
  flush();
  manager.create({ id: first, message: 'Replaced', placement: 'top-end' });
  manager.create({ message: 'Second', placement: 'bottom-start' });
  manager.create({ message: 'Third' });
  flush();

  expect(bottom?.firstElementChild).toBe(original);
  expect(contents(host)).toHaveLength(2);
  expect(host.querySelector('ol[data-placement="bottom-start"]')?.textContent).toContain('Second');
  expect(host.querySelector('ol[data-placement="top"]')).toBeNull();

  manager.dismiss(first);
  flush();

  expect(host.querySelector('ol[data-placement="top"]')?.textContent).toContain('Third');
  expect(host.querySelector('ol[data-placement="bottom"]')).toBeNull();
});

it('updates a duplicate ID in place and distinguishes timed and programmatic closing', () => {
  vi.useFakeTimers();
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} maxVisible={1} />);
  const onClose = vi.fn();
  manager.create({ id: 'save', message: 'First save', duration: 4000 });
  manager.create({ message: 'Waiting', duration: 1000 });
  flush();
  const first = host.querySelector('li');
  vi.advanceTimersByTime(3000);

  manager.create({ id: 'save', message: 'Saved again', duration: 4000, onClose });
  flush();
  expect(host.querySelector('li')).toBe(first);
  expect(contents(host)).toEqual(['Saved again']);

  vi.advanceTimersByTime(3000);
  manager.update('save', { message: 'Updated' });
  flush();
  vi.advanceTimersByTime(999);
  expect(contents(host)).toEqual(['Updated']);

  vi.advanceTimersByTime(1);
  flush();
  expect(onClose).toHaveBeenCalledExactlyOnceWith('timeout');
  expect(contents(host)).toEqual(['Waiting']);
  vi.advanceTimersByTime(1000);
  flush();
  expect(contents(host)).toEqual([]);
});

it('keeps a Promise in its slot and ignores a result from a replaced operation', async () => {
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} />);
  const first = deferredNumber();
  const second = deferredNumber();
  const options = {
    id: 'export',
    placement: 'top-end' as const,
    loading: { message: 'Exporting' },
    success: (count: number) => ({ message: `Exported ${count}` }),
    error: { message: 'Export failed' },
  };

  manager.promise(first.promise, options);
  flush();
  const slot = host.querySelector('li');
  expect(host.querySelector('.fern-spinner')?.getAttribute('aria-hidden')).toBe('true');

  manager.promise(second.promise, options);
  first.resolve(10);
  await first.promise;
  flush();
  expect(contents(host)).toEqual(['Exporting']);

  second.reject(new Error('Unavailable'));
  await second.promise.catch(() => undefined);
  flush();

  expect(contents(host)).toEqual(['Export failed']);
  expect(host.querySelector('li')).toBe(slot);
  expect(slot?.parentElement?.dataset.placement).toBe('top-end');
  expect(host.querySelector('.fern-toast-type--error')).toBeTruthy();
  expect(host.querySelector('.fern-spinner')).toBeNull();
});

it('applies a Promise result while waiting and ignores results after clearing', async () => {
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} maxVisible={1} />);
  const pending = deferredNumber();
  const cleared = deferredNumber();
  const options = {
    loading: { message: 'Preparing' },
    success: (count: number) => ({ message: `Ready (${count})` }),
    error: { message: 'Failed' },
  };
  const first = manager.create({ message: 'First' });
  const ready = manager.promise(pending.promise, options);

  pending.resolve(3);
  await pending.promise;
  manager.dismiss(first);
  flush();
  expect(contents(host)).toEqual(['Ready (3)']);

  manager.promise(cleared.promise, { ...options, id: 'reuse' });
  manager.clearQueue();
  manager.create({ id: 'reuse', message: 'New entry' });
  cleared.resolve(99);
  await cleared.promise;
  manager.dismiss(ready);
  flush();
  expect(contents(host)).toEqual(['New entry']);
});

it('pauses while focused, closes by Escape and restores focus', () => {
  vi.useFakeTimers();
  const manager = createToastManager();
  const onClose = vi.fn();
  const host = mount(() => (
    <>
      <button type="button">Trigger</button>
      <ToastProvider manager={manager} />
    </>
  ));
  const trigger = host.querySelector('button');
  trigger?.focus();
  manager.create({ message: 'Ready', duration: 1000, onClose });
  flush();

  expect(document.activeElement).toBe(trigger);
  const close = host.querySelector<HTMLButtonElement>('button[aria-label="Close"]');
  close?.focus();
  flush();
  vi.advanceTimersByTime(2000);
  expect(contents(host)).toEqual(['Ready']);

  close?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  flush();
  expect(contents(host)).toEqual([]);
  expect(onClose).toHaveBeenCalledExactlyOnceWith('close');
  expect(document.activeElement).toBe(trigger);
});

it('restores focus inside a shadow root after closing the last toast', () => {
  const manager = createToastManager();
  const host = document.createElement('div');
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  const dispose = render(
    () => (
      <>
        <button type="button">Trigger</button>
        <ToastProvider manager={manager} />
      </>
    ),
    root,
  );
  cleanups.push(() => {
    dispose();
    host.remove();
  });
  flush();

  const trigger = root.querySelector('button');
  trigger?.focus();
  manager.create({ message: 'Ready' });
  flush();
  const close = root.querySelector<HTMLButtonElement>('button[aria-label="Close"]');
  close?.focus();
  expect(root.activeElement).toBe(close);

  close?.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }),
  );
  flush();

  expect(root.querySelector('button[aria-label="Close"]')).toBeNull();
  expect(root.activeElement).toBe(trigger);
});

it('focuses a remaining toast in another position after closing the focused toast', () => {
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} />);
  manager.create({ message: 'Export complete', placement: 'top' });
  manager.create({ message: 'Draft saved' });
  flush();

  const topClose = host.querySelector<HTMLButtonElement>('ol[data-placement="top"] button');
  const bottomClose = host.querySelector<HTMLButtonElement>('ol[data-placement="bottom"] button');
  topClose?.focus();
  expect(document.activeElement).toBe(topClose);

  topClose?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  flush();

  expect(contents(host)).toEqual(['Draft saved']);
  expect(document.activeElement).toBe(bottomClose);
});

it('announces updated toast content without moving focus', () => {
  const manager = createToastManager();
  const host = mount(() => (
    <>
      <button type="button">Export</button>
      <ToastProvider manager={manager} />
    </>
  ));
  const trigger = host.querySelector('button');
  trigger?.focus();
  const id = manager.create({ message: 'Exporting', loading: true });
  flush();
  const live = host.querySelector('[role="status"]');
  expect(live?.textContent).toBe('Exporting');

  manager.update(id, { message: 'Export complete', loading: false });
  flush();

  expect(live?.textContent).toBe('Export complete');
  expect(document.activeElement).toBe(trigger);
});

it('runs an action once and announces repeated messages with fresh nodes', () => {
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} maxVisible={1} />);
  const onClose = vi.fn();
  const onClick = vi.fn();
  manager.create({ message: 'Saved', action: { label: 'Undo', onClick }, onClose });
  manager.create({ message: 'Saved' });
  flush();
  const live = host.querySelector('[role="status"]');
  const announcement = live?.firstElementChild;
  const action = host.querySelector<HTMLButtonElement>('.fern-toast-action');

  expect(live?.textContent).toBe('Saved');
  action?.click();
  action?.click();
  flush();

  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onClose).toHaveBeenCalledExactlyOnceWith('action');
  expect(live?.textContent).toBe('Saved');
  expect(live?.firstElementChild).not.toBe(announcement);
});

it.each([true, false])('honors motion preference when advancing the queue (%s)', (motion) => {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', () => ({ matches: motion }));
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} maxVisible={1} />);
  const first = manager.create({ message: 'First' });
  manager.create({ message: 'Second' });
  flush();

  manager.dismiss(first);
  flush();
  expect(contents(host)).toEqual(motion ? ['First'] : ['Second']);

  vi.advanceTimersByTime(140);
  flush();
  expect(contents(host)).toEqual(['Second']);
});

it.each([true, false])('slides both toasts together only when motion is allowed (%s)', (motion) => {
  vi.stubGlobal('matchMedia', () => ({ matches: motion }));
  const manager = createToastManager();
  const host = mount(() => <ToastProvider manager={manager} />);
  manager.create({ message: 'First' });
  flush();

  const list = host.querySelector('ol') as HTMLOListElement;
  const first = list.firstElementChild as HTMLElement;
  const animate = vi.fn(() => ({ cancel() {}, onfinish() {} }));
  Object.assign(list, { animate });
  Object.assign(HTMLLIElement.prototype, { animate });
  cleanups.push(() => Reflect.deleteProperty(HTMLLIElement.prototype, 'animate'));
  const measure = () => new DOMRect(0, 300 - list.children.length * 60, 320, 50);
  vi.spyOn(list, 'getBoundingClientRect').mockImplementation(measure);
  vi.spyOn(first, 'getBoundingClientRect').mockImplementation(measure);

  manager.create({ message: 'Second' });
  flush();

  expect(contents(host)).toEqual(['First', 'Second']);
  const second = list.lastElementChild!;
  expect(second.hasAttribute('data-stacked')).toBe(motion);
  if (motion) {
    expect(animate.mock.contexts).toEqual([first, second]);
    const slide = [
      [{ transform: 'translateY(60px)' }, { transform: 'translateY(0)' }],
      expect.objectContaining({ duration: 180 }),
    ];
    expect(animate.mock.calls).toEqual([slide, slide]);
    expect(list.hasAttribute('data-sliding')).toBe(true);
    for (const animation of animate.mock.results) {
      animation.value.onfinish();
    }
    expect(list.hasAttribute('data-sliding')).toBe(false);
  } else {
    expect(animate).not.toHaveBeenCalled();
  }
});

it('cleans up mounted timers and waiting entries when the provider unmounts', () => {
  vi.useFakeTimers();
  const manager = createToastManager();
  const onClose = vi.fn();
  const host = document.createElement('div');
  const dispose = render(() => <ToastProvider manager={manager} />, host);
  flush();
  manager.create({ message: 'Timed', duration: 1000, onClose });
  manager.create({ message: 'Waiting', onClose });
  flush();
  expect(vi.getTimerCount()).toBeGreaterThan(0);

  dispose();
  vi.advanceTimersByTime(1000);
  const remounted = mount(() => <ToastProvider manager={manager} />);
  expect(contents(remounted)).toEqual([]);
  expect(onClose).not.toHaveBeenCalled();
});

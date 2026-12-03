import { type JSX, render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, vi } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

it('selects the first enabled tab, connects its panel, and does not submit a form', async () => {
  const host = document.createElement('div');
  const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
  const dispose = render(
    () => (
      <form onSubmit={onSubmit}>
        <Tabs>
          <TabsList aria-label="Page sections">
            <TabsTrigger value="disabled" disabled>
              Disabled
            </TabsTrigger>
            <TabsTrigger value="article">Article</TabsTrigger>
            <TabsTrigger value="talk">Talk</TabsTrigger>
          </TabsList>
          <TabsContent value="article">Read the article</TabsContent>
          <TabsContent value="talk">Discuss the article</TabsContent>
        </Tabs>
      </form>
    ),
    host,
  );

  try {
    flush();
    const list = host.querySelector('[role="tablist"]')!;
    const [, article, talk] = host.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    const panel = host.querySelector('[role="tabpanel"]')!;

    expect(list.getAttribute('aria-label')).toBe('Page sections');
    expect(list.getAttribute('aria-orientation')).toBe('horizontal');
    expect(article.getAttribute('aria-selected')).toBe('true');
    expect(article.id).toMatch(/^fern-tabs-/);
    expect(article.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(article.id);

    talk.click();
    flush();

    expect(talk.type).toBe('button');
    expect(talk.getAttribute('aria-selected')).toBe('true');
    expect(host.querySelector('[role="tabpanel"]:not([hidden])')?.textContent).toBe(
      'Discuss the article',
    );
    await vi.waitFor(() => expect(host.contains(panel)).toBe(false));
    expect(onSubmit).not.toHaveBeenCalled();
  } finally {
    dispose();
  }
});

it('reports selection requests and follows the controlled value even while disabled', () => {
  const host = document.createElement('div');
  const [value, setValue] = createSignal('article');
  const [disabled, setDisabled] = createSignal(false);
  const onChange = vi.fn();
  const dispose = render(
    () => (
      <Tabs value={value()} onChange={onChange} disabled={disabled()}>
        <TabsList aria-label="Page sections">
          <TabsTrigger value="article">Article</TabsTrigger>
          <TabsTrigger value="talk">Talk</TabsTrigger>
        </TabsList>
        <TabsContent value="article">Read the article</TabsContent>
        <TabsContent value="talk">Discuss the article</TabsContent>
      </Tabs>
    ),
    host,
  );

  try {
    flush();
    const [article, talk] = host.querySelectorAll<HTMLButtonElement>('[role="tab"]');

    talk.click();
    flush();
    expect(onChange).toHaveBeenCalledExactlyOnceWith('talk');
    expect(article.getAttribute('aria-selected')).toBe('true');

    setDisabled(true);
    flush();
    talk.click();
    flush();
    expect(article.disabled && talk.disabled).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);

    setValue('talk');
    flush();
    expect(talk.getAttribute('aria-selected')).toBe('true');
    expect(host.querySelector('[role="tabpanel"]:not([hidden])')?.textContent).toBe(
      'Discuss the article',
    );
  } finally {
    dispose();
  }
});

it.each([
  { mode: 'automatic', direction: 'ltr', orientation: 'horizontal', arrow: 'ArrowRight' },
  { mode: 'manual', direction: 'ltr', orientation: 'horizontal', arrow: 'ArrowRight' },
  { mode: 'automatic', direction: 'rtl', orientation: 'horizontal', arrow: 'ArrowLeft' },
  { mode: 'automatic', direction: 'ltr', orientation: 'vertical', arrow: 'ArrowDown' },
] as const)(
  'moves focus and activates tabs in $mode mode ($orientation, $direction)',
  ({ mode, direction, orientation, arrow }) => {
    const host = document.body.appendChild(document.createElement('div'));
    const dispose = render(
      () => (
        <Tabs defaultValue="article" activationMode={mode} orientation={orientation}>
          <TabsList aria-label="Page sections" style={{ direction }}>
            <TabsTrigger value="article">Article</TabsTrigger>
            <TabsTrigger value="history" disabled>
              History
            </TabsTrigger>
            <TabsTrigger value="talk">Talk</TabsTrigger>
          </TabsList>
          <TabsContent value="article">Read the article</TabsContent>
          <TabsContent value="talk">Discuss the article</TabsContent>
        </Tabs>
      ),
      host,
    );

    try {
      flush();
      const [article, , talk] = host.querySelectorAll<HTMLButtonElement>('[role="tab"]');

      article.focus();
      flush();
      article.dispatchEvent(new KeyboardEvent('keydown', { key: arrow, bubbles: true }));
      flush();

      expect(document.activeElement).toBe(talk);
      expect(talk.getAttribute('aria-selected')).toBe(mode === 'automatic' ? 'true' : 'false');

      talk.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      flush();
      expect(talk.getAttribute('aria-selected')).toBe('true');
    } finally {
      dispose();
      host.remove();
    }
  },
);

it('hides a kept panel while preserving its input node and value', () => {
  const host = document.createElement('div');
  const dispose = render(
    () => (
      <Tabs defaultValue="draft">
        <TabsList aria-label="Edit tools">
          <TabsTrigger value="draft">Draft</TabsTrigger>
          <TabsTrigger value="sources">Sources</TabsTrigger>
        </TabsList>
        <TabsContent keepMounted value="draft" class="grid">
          <input aria-label="Edit summary" />
        </TabsContent>
        <TabsContent value="sources">Check the sources</TabsContent>
      </Tabs>
    ),
    host,
  );

  try {
    flush();
    const [draft, sources] = host.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    const panel = host.querySelector<HTMLDivElement>('[role="tabpanel"]')!;
    const input = host.querySelector('input')!;
    input.value = 'Verify dates';

    sources.click();
    flush();
    expect(panel.hidden).toBe(true);
    expect(host.querySelector('input')).toBe(input);

    draft.click();
    flush();
    expect(panel.hidden).toBe(false);
    expect(host.querySelector('input')?.value).toBe('Verify dates');
  } finally {
    dispose();
  }
});

it('renders real link targets and activates them with Space while enabled', () => {
  const host = document.createElement('div');
  const [disabled, setDisabled] = createSignal(false);
  const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
  const onChange = vi.fn();

  function RouterLink(props: JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
    return <a {...props} data-router-link="" />;
  }

  const dispose = render(
    () => (
      <Tabs value="article" onChange={onChange} activationMode="manual" disabled={disabled()}>
        <TabsList aria-label="Page sections">
          <TabsTrigger as="a" href="/article" value="article">
            Article
          </TabsTrigger>
          <TabsTrigger as={RouterLink} href="/talk" value="talk" onClick={onClick}>
            Talk
          </TabsTrigger>
        </TabsList>
        <TabsContent value="article">Read the article</TabsContent>
        <TabsContent value="talk">Discuss the article</TabsContent>
      </Tabs>
    ),
    host,
  );

  try {
    flush();
    const [article, talk] = host.querySelectorAll('a');
    expect(article.getAttribute('href')).toBe('/article');
    expect(article.hasAttribute('type')).toBe(false);
    expect(talk.hasAttribute('data-router-link')).toBe(true);
    expect(talk.getAttribute('href')).toBe('/talk');

    const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    talk.dispatchEvent(space);
    expect(space.defaultPrevented).toBe(true);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledExactlyOnceWith('talk');

    talk.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true }));
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenCalledTimes(1);

    setDisabled(true);
    flush();

    for (const link of host.querySelectorAll('a')) {
      expect(link.hasAttribute('href')).toBe(false);
      expect(link.getAttribute('aria-disabled')).toBe('true');
      expect(link.hasAttribute('tabindex')).toBe(false);
      link.click();
    }
    expect(onClick).toHaveBeenCalledTimes(2);
  } finally {
    dispose();
  }
});

it('shows scroll controls only at scrollable edges and keeps focus when a control disappears', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  let resize: () => void = () => {};
  const disconnect = vi.fn();
  const [orientation, setOrientation] = createSignal<'horizontal' | 'vertical'>('horizontal');

  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resize = callback;
      }

      observe() {}
      disconnect = disconnect;
    },
  );

  const dispose = render(
    () => (
      <Tabs defaultValue="article" orientation={orientation()}>
        <TabsList aria-label="Article workspace">
          <TabsTrigger value="article">Article</TabsTrigger>
          <TabsTrigger value="talk">Talk</TabsTrigger>
        </TabsList>
        <TabsContent value="article">Read the article</TabsContent>
        <TabsContent value="talk">Discuss the article</TabsContent>
      </Tabs>
    ),
    host,
  );

  try {
    flush();
    const scroller = host.querySelector<HTMLDivElement>('.fern-tabs-list-scroller')!;
    let width = 100;
    Object.defineProperty(scroller, 'clientWidth', { get: () => width });
    Object.defineProperty(scroller, 'scrollWidth', { value: 200 });
    scroller.scrollBy = vi.fn();

    expect(host.querySelector('.fern-tabs-scroll-button[data-visible]')).toBeNull();

    resize();
    flush();
    const buttons = () => [
      ...host.querySelectorAll<HTMLButtonElement>('.fern-tabs-scroll-button[data-visible]'),
    ];
    expect(buttons().map((button) => button.getAttribute('aria-label'))).toEqual([
      'Scroll tabs forward',
    ]);
    const [forward] = buttons();
    const hiddenBack = host.querySelector('[data-edge="before"]')!;
    expect(hiddenBack.hasAttribute('inert')).toBe(true);
    expect(hiddenBack.getAttribute('aria-hidden')).toBe('true');
    expect(forward.hasAttribute('inert')).toBe(false);
    expect(forward.hasAttribute('aria-hidden')).toBe(false);
    expect(scroller.hasAttribute('data-overflow-before')).toBe(false);
    expect(scroller.hasAttribute('data-overflow-after')).toBe(true);
    expect(forward.getAttribute('aria-controls')).toBe(host.querySelector('[role="tablist"]')?.id);
    scroller.style.scrollPaddingRight = '20px';
    forward.click();
    expect(scroller.scrollBy).toHaveBeenCalledExactlyOnceWith({ left: 64 });
    expect(host.querySelector('[aria-selected="true"]')?.textContent).toBe('Article');

    forward.focus();
    flush();
    expect(document.activeElement).toBe(forward);
    scroller.scrollLeft = 50;
    scroller.dispatchEvent(new Event('scroll'));
    flush();
    expect(buttons().map((button) => button.getAttribute('aria-label'))).toEqual([
      'Scroll tabs backward',
      'Scroll tabs forward',
    ]);
    const [back] = buttons();

    scroller.scrollLeft = 100;
    scroller.dispatchEvent(new Event('scroll'));
    flush();
    expect(buttons()).toEqual([back]);
    expect(forward.hasAttribute('inert')).toBe(true);
    expect(forward.getAttribute('aria-hidden')).toBe('true');
    expect(back.hasAttribute('inert')).toBe(false);
    expect(back.hasAttribute('aria-hidden')).toBe(false);
    expect(scroller.hasAttribute('data-overflow-before')).toBe(true);
    expect(scroller.hasAttribute('data-overflow-after')).toBe(false);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    expect(document.activeElement).toBe(back);

    setOrientation('vertical');
    flush();
    expect(buttons()).toEqual([]);
    expect(scroller.hasAttribute('data-overflow-before')).toBe(false);

    setOrientation('horizontal');
    flush();
    expect(buttons()).toEqual([back]);

    width = 200;
    resize();
    flush();
    expect(host.querySelector('.fern-tabs-scroll-button[data-visible]')).toBeNull();
  } finally {
    dispose();
    host.remove();
    vi.unstubAllGlobals();
  }

  expect(disconnect).toHaveBeenCalledOnce();
});

it('scrolls a focused tab clear of the covered edges', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const dispose = render(
    () => (
      <Tabs defaultValue="article">
        <TabsList aria-label="Page sections">
          <TabsTrigger value="article">Article</TabsTrigger>
          <TabsTrigger value="talk">Talk</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
    host,
  );

  try {
    flush();
    const scroller = host.querySelector<HTMLDivElement>('.fern-tabs-list-scroller')!;
    const talk = host.querySelectorAll<HTMLButtonElement>('[role="tab"]')[1];
    Object.defineProperty(scroller, 'clientWidth', { value: 100 });
    Object.defineProperty(scroller, 'scrollWidth', { value: 200 });
    scroller.scrollBy = vi.fn();
    scroller.getBoundingClientRect = () => new DOMRect(0, 0, 100, 32);
    scroller.style.scrollPaddingLeft = '20px';
    talk.getBoundingClientRect = () => new DOMRect(10, 0, 50, 32);

    talk.focus();
    flush();
    expect(scroller.scrollBy).toHaveBeenLastCalledWith({ left: -10 });

    scroller.style.scrollPaddingLeft = '';
    scroller.style.scrollPaddingRight = '20px';
    talk.getBoundingClientRect = () => new DOMRect(40, 0, 50, 32);
    talk.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(scroller.scrollBy).toHaveBeenLastCalledWith({ left: 10 });
  } finally {
    dispose();
    host.remove();
  }
});

import { render } from '@solidjs/web';
import { flush } from 'solid-js';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './app';
import { pages } from './navigation';

let dispose: (() => void) | undefined;

beforeEach(() => {
  localStorage.clear();

  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    return window.setTimeout(() => callback(performance.now()), 0);
  });
  vi.stubGlobal('cancelAnimationFrame', (frame: number) => window.clearTimeout(frame));
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  dispose?.();
  document.body.innerHTML = '';
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function mount(path = '/foundations/colors') {
  history.replaceState(null, '', path);
  const host = document.createElement('div');
  document.body.append(host);
  dispose = render(() => <App />, host);
  flush();

  return host;
}

it('keeps navigation correct for a trailing slash', () => {
  const host = mount('/components/button/');

  expect(
    host.querySelector('nav[aria-label="Main navigation"] a[aria-current="page"]')?.textContent,
  ).toBe('Button');
  expect(host.querySelector('nav[aria-label="On this page"] a')?.getAttribute('href')).toBe(
    '/components/button/#playground',
  );
});

it('keeps Tabs navigation selected when linked tabs change the query', async () => {
  const host = mount('/components/spinner');
  const navigation = host.querySelector('nav[aria-label="Main navigation"]')!;
  const tabsLink = navigation.querySelector<HTMLAnchorElement>('a[href="/components/tabs"]')!;

  tabsLink.click();
  await vi.waitFor(() => {
    flush();
    expect(document.title).toBe('Tabs · Fern Docs');
    expect(tabsLink.getAttribute('aria-current')).toBe('page');
  });

  for (const view of ['article', 'history']) {
    host.querySelector<HTMLAnchorElement>(`main a[href="?view=${view}#links"]`)!.click();

    await vi.waitFor(() => {
      flush();
      expect(location.search).toBe(`?view=${view}`);
      expect(tabsLink.getAttribute('aria-current')).toBe('page');
      expect(document.title).toBe('Tabs · Fern Docs');
    });
  }
});

it('navigates through a polymorphic Button and focuses main', async () => {
  const host = mount('/components/button');
  host.querySelector<HTMLAnchorElement>('main a.fern-button')!.click();

  await vi.waitFor(() => {
    flush();
    expect(location.pathname).toBe('/foundations/colors');
    expect(document.activeElement).toBe(host.querySelector('main'));
  });
});

it('redirects the home URL without adding a history entry', async () => {
  const length = history.length;
  const host = mount('/');

  await vi.waitFor(() => {
    flush();
    expect(location.pathname).toBe('/foundations/colors');
    expect(host.querySelector('main h1')?.textContent).toBe('Colors');
  });

  expect(location.hash).toBe('');
  expect(history.length).toBe(length);
});

it('scrolls to a Vietnamese heading in a direct fragment URL', async () => {
  const id = 'tri-thức-mở-cho-mọi-người';
  const host = mount(`/foundations/typography#${id}`);
  const heading = host.querySelector<HTMLElement>(`#${id}`)!;
  heading.scrollIntoView = vi.fn();

  await vi.waitFor(() => {
    expect(heading.scrollIntoView).toHaveBeenCalledWith({ block: 'start' });
  });
});

it('tracks visible subsections without changing the URL', () => {
  const host = mount('/components/native-select');
  const nav = host.querySelector('nav[aria-label="On this page"]')!;
  const headings = host.querySelectorAll<HTMLElement>('.fern-docs-content > :is(h2, h3)');
  const target = host.querySelector('#long-list')!;

  vi.spyOn(nav.parentElement!, 'clientHeight', 'get').mockReturnValue(600);
  vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);
  headings[0].style.scrollMarginTop = '100px';
  for (const heading of headings) {
    const y =
      heading === target
        ? 100
        : target.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING
          ? 500
          : -500;
    vi.spyOn(heading, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, y, 100, 30));
  }

  window.dispatchEvent(new Event('scroll'));
  flush();
  expect(nav.querySelector('[aria-current="location"]')?.textContent).toBe('Long list');
  expect(location.hash).toBe('');
});

it('keeps a linked subsection active at the bottom until the reader scrolls away', async () => {
  const host = mount('/components/label');
  const nav = host.querySelector('nav[aria-label="On this page"]')!;
  const target = host.querySelector<HTMLElement>('#labeloptional')!;
  target.scrollIntoView = vi.fn();
  vi.spyOn(nav.parentElement!, 'clientHeight', 'get').mockReturnValue(600);
  vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(
    window.innerHeight + 500,
  );
  vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 300, 100, 30));
  host.querySelector<HTMLElement>('#examples')!.style.scrollMarginTop = '100px';

  const link = nav.querySelector<HTMLAnchorElement>('a[href$="#labeloptional"]')!;
  link.click();
  await vi.waitFor(() => {
    flush();
    expect(target.scrollIntoView).toHaveBeenCalled();
  });

  function scroll(y: number) {
    vi.stubGlobal('scrollY', y);
    window.dispatchEvent(new Event('scroll'));
    flush();
  }

  scroll(500);
  expect(link.getAttribute('aria-current')).toBe('location');
  scroll(100);
  scroll(500);
  expect(nav.querySelector('[aria-current="location"]')?.textContent).toBe('Accessibility');

  link.click();
  flush();
  expect(link.getAttribute('aria-current')).toBe('location');
});

it('keeps the playground mounted when navigating to a section', async () => {
  const host = mount('/components/button');
  const label = host.querySelector<HTMLInputElement>('.playground .fern-input')!;

  label.value = 'Keep this label';
  label.dispatchEvent(new Event('input', { bubbles: true }));
  flush();

  const accessibility = host.querySelector<HTMLElement>('#accessibility')!;
  accessibility.scrollIntoView = vi.fn();
  const link = host.querySelector<HTMLAnchorElement>(
    'nav[aria-label="On this page"] a[href="/components/button#accessibility"]',
  )!;
  link.click();

  await vi.waitFor(() => {
    flush();
    expect(link.getAttribute('aria-current')).toBe('location');
    expect(accessibility.scrollIntoView).toHaveBeenCalled();
  });

  expect(host.querySelector<HTMLInputElement>('.playground .fern-input')?.value).toBe(
    'Keep this label',
  );
});

it('moves skip-link focus to main', async () => {
  const host = mount('/components/button');
  const main = host.querySelector('main')!;
  main.scrollIntoView = vi.fn();
  host.querySelector<HTMLAnchorElement>('a[href="/components/button#main"]')!.click();

  await vi.waitFor(() => {
    flush();
    expect(location.hash).toBe('#main');
    expect(document.activeElement).toBe(main);
  });
});

it('opens every configured page and links its table of contents to rendered sections', async () => {
  const host = mount();

  for (const page of pages) {
    const link = host.querySelector<HTMLAnchorElement>(
      `nav[aria-label="Main navigation"] a[href="${page.path}"]`,
    )!;
    link.click();

    await vi.waitFor(() => {
      flush();
      expect(host.querySelector('main h1')?.textContent).toBe(page.title);
    });

    expect(location.pathname).toBe(page.path);
    expect(document.title).toBe(`${page.title} · Fern Docs`);
    expect(host.querySelectorAll('main h1')).toHaveLength(1);
    expect(host.querySelector('main header p')?.textContent).toBe(page.group);
    expect(host.querySelector('main header p:last-child')?.textContent).toBe(page.description);
    expect(link.getAttribute('aria-current')).toBe('page');
    const headings = host.querySelectorAll('.fern-docs-content > :is(h2, h3)');
    const sections = host.querySelectorAll<HTMLAnchorElement>('nav[aria-label="On this page"] a');
    expect([...sections].map((anchor) => anchor.textContent)).toEqual(
      [...headings].map((node) => node.textContent),
    );
    expect(page.sections.map(({ level }) => level)).toEqual(
      [...headings].map((node) => Number(node.tagName[1])),
    );

    for (const anchor of sections) {
      const id = decodeURIComponent(anchor.hash.slice(1));
      const target = document.getElementById(id);
      expect(target?.matches('h2, h3')).toBe(true);
      expect(target?.textContent).toBe(anchor.textContent);
    }
  }
});

it('renders a missing page and recovers through its native link', async () => {
  const host = mount('/missing-page');

  await vi.waitFor(() => {
    flush();
    expect(host.querySelector('main h1')?.textContent).toBe('Page not found');
  });

  expect(document.title).toBe('Page not found · Fern Docs');
  expect(host.querySelector('nav[aria-label="On this page"]')).toBeNull();

  const recoveryLink = host.querySelector<HTMLAnchorElement>('main a')!;
  recoveryLink.click();

  await vi.waitFor(() => {
    flush();
    expect(host.querySelector('main h1')?.textContent).toBe('Colors');
  });
});

it('supports browser Back and Forward navigation', async () => {
  const host = mount('/components/button');
  host
    .querySelector<HTMLAnchorElement>(
      'nav[aria-label="Main navigation"] a[href="/foundations/colors"]',
    )!
    .click();

  await vi.waitFor(() => {
    flush();
    expect(host.querySelector('main h1')?.textContent).toBe('Colors');
  });

  history.back();

  await vi.waitFor(() => {
    flush();
    expect(location.pathname).toBe('/components/button');
    expect(host.querySelector('main h1')?.textContent).toBe('Button');
  });

  history.forward();

  await vi.waitFor(() => {
    flush();
    expect(location.pathname).toBe('/foundations/colors');
    expect(host.querySelector('main h1')?.textContent).toBe('Colors');
  });
});

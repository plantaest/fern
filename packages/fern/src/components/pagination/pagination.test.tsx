import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, vi } from 'vitest';
import {
  Pagination,
  PaginationFirst,
  PaginationItems,
  PaginationLast,
  type PaginationLinkProps,
  PaginationNext,
  PaginationPrevious,
} from './pagination';

it('changes page within a bounded range while keeping the focused number', () => {
  const host = document.createElement('div');
  document.body.append(host);
  const onPageChange = vi.fn();
  const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
  const dispose = render(
    () => (
      <form onSubmit={onSubmit}>
        <Pagination count={12} defaultPage={6} onPageChange={onPageChange}>
          <PaginationPrevious />
          <PaginationItems />
          <PaginationNext />
        </Pagination>
      </form>
    ),
    host,
  );

  try {
    flush();
    const list = host.querySelector('nav[aria-label="Pagination"] ul')!;
    const numbers = () => [...list.querySelectorAll('button:not([aria-label])')];
    expect(numbers().map((button) => button.textContent)).toEqual(['1', '5', '6', '7', '12']);
    expect(list.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(2);

    const seventh = numbers()[3] as HTMLButtonElement;
    seventh.focus();
    seventh.click();
    flush();

    expect(document.activeElement).toBe(seventh);
    expect(seventh.getAttribute('aria-current')).toBe('page');
    expect(numbers().map((button) => button.textContent)).toEqual(['1', '6', '7', '8', '12']);
    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(7);
    expect(onSubmit).not.toHaveBeenCalled();
  } finally {
    dispose();
    host.remove();
  }
});

it('updates the page range with the current page, boundaries, and siblings', () => {
  const host = document.createElement('div');
  const [page, setPage] = createSignal(10);
  const [boundaryCount, setBoundaryCount] = createSignal(2);
  const [siblingCount, setSiblingCount] = createSignal(1);
  const dispose = render(
    () => (
      <Pagination
        count={20}
        page={page()}
        boundaryCount={boundaryCount()}
        siblingCount={siblingCount()}
      >
        <PaginationItems />
      </Pagination>
    ),
    host,
  );

  try {
    const items = () =>
      [...host.querySelectorAll('.fern-pagination-item')].map((item) => item.textContent);

    flush();
    expect(items()).toEqual(['1', '2', '…', '9', '10', '11', '…', '19', '20']);

    setPage(4);
    flush();
    expect(items()).toEqual(['1', '2', '3', '4', '5', '6', '…', '19', '20']);

    setPage(17);
    flush();
    expect(items()).toEqual(['1', '2', '…', '15', '16', '17', '18', '19', '20']);

    setPage(10);
    setBoundaryCount(0);
    flush();
    expect(items()).toEqual(['…', '9', '10', '11', '…']);

    setSiblingCount(2);
    flush();
    expect(items()).toEqual(['…', '8', '9', '10', '11', '12', '…']);
  } finally {
    dispose();
  }
});

it('follows the controlled page, updates the label, and keeps it within the count', () => {
  const host = document.createElement('div');
  const [count, setCount] = createSignal(8);
  const [page, setPage] = createSignal(1);
  const [disabled, setDisabled] = createSignal(false);
  const [size, setSize] = createSignal<'sm' | 'lg'>('sm');
  const onPageChange = vi.fn();
  const dispose = render(
    () => (
      <Pagination
        count={count()}
        page={page()}
        onPageChange={onPageChange}
        layout="responsive"
        size={size()}
        formatLabel={({ page, totalPages }) => `${page} / ${totalPages}`}
        disabled={disabled()}
      >
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext aria-label="Next batch">Next</PaginationNext>
      </Pagination>
    ),
    host,
  );

  try {
    flush();
    const previous = host.querySelector<HTMLButtonElement>('button[aria-label="Previous page"]')!;
    const next = host.querySelector<HTMLButtonElement>('button[aria-label="Next batch"]')!;
    const current = () => host.querySelector('[aria-current="page"]')?.textContent;
    expect(previous.disabled).toBe(true);
    expect(next.textContent).toBe('Next');
    expect(next.classList).toContain('fern-button-size--sm');

    next.click();
    flush();
    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2);
    expect(current()).toBe('1');

    setPage(7);
    setCount(3);
    setSize('lg');
    flush();
    expect(current()).toBe('3');
    expect(host.querySelector('.fern-pagination-label')?.textContent).toBe('3 / 3');
    expect(next.disabled).toBe(true);
    expect(next.classList).toContain('fern-button-size--lg');

    setDisabled(true);
    flush();
    previous.click();
    expect(host.querySelectorAll('button:enabled')).toHaveLength(0);
    expect(onPageChange).toHaveBeenCalledTimes(1);
  } finally {
    dispose();
  }
});

it('shows page 1 with disabled step controls and hides pagination when the count reaches zero', () => {
  const host = document.createElement('div');
  const [count, setCount] = createSignal(1);
  const dispose = render(
    () => (
      <Pagination count={count()}>
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
      </Pagination>
    ),
    host,
  );

  try {
    flush();
    expect(host.querySelector('button:enabled[aria-current="page"]')?.textContent).toBe('1');
    const disabledSteps = [...host.querySelectorAll('button:disabled')];
    expect(disabledSteps.map((button) => button.getAttribute('aria-label'))).toEqual([
      'Previous page',
      'Next page',
    ]);

    setCount(0);
    flush();
    expect(host.querySelector('nav')).toBeNull();
  } finally {
    dispose();
  }
});

it('jumps to the first and last pages with composed edge controls', () => {
  const host = document.createElement('div');
  const onPageChange = vi.fn();
  const dispose = render(
    () => (
      <Pagination count={20} defaultPage={10} onPageChange={onPageChange}>
        <PaginationFirst />
        <PaginationLast />
      </Pagination>
    ),
    host,
  );

  try {
    flush();
    const first = host.querySelector<HTMLButtonElement>('button[aria-label="First page"]')!;
    const last = host.querySelector<HTMLButtonElement>('button[aria-label="Last page"]')!;
    expect([...host.querySelectorAll('button')]).toEqual([first, last]);

    last.click();
    flush();
    expect(last.disabled).toBe(true);
    expect(first.disabled).toBe(false);

    first.click();
    flush();
    expect(first.disabled).toBe(true);
    expect(last.disabled).toBe(false);
    expect(onPageChange.mock.calls).toEqual([[20], [1]]);
  } finally {
    dispose();
  }
});

it('renders native links and follows the controlled page', () => {
  const host = document.createElement('div');
  document.body.append(host);
  const [page, setPage] = createSignal(0);
  const [disabled, setDisabled] = createSignal(false);
  const dispose = render(
    () => (
      <Pagination
        count={4}
        page={page()}
        getControlProps={({ page }) => ({ href: `?namespace=article&page=${page}` })}
        disabled={disabled()}
      >
        <PaginationFirst />
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
        <PaginationLast />
      </Pagination>
    ),
    host,
  );

  try {
    flush();
    const current = () => host.querySelector('a[aria-current="page"]')?.textContent;
    const previous = host.querySelector('a[aria-label="Previous page"]')!;
    const first = host.querySelector('a[aria-label="First page"]')!;
    const last = host.querySelector('a[aria-label="Last page"]')!;
    const second = host.querySelector<HTMLAnchorElement>(
      '.fern-pagination-item a[href="?namespace=article&page=2"]',
    )!;
    expect(current()).toBe('1');
    expect(previous.hasAttribute('href')).toBe(false);
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    expect(first.hasAttribute('href')).toBe(false);
    expect(last.getAttribute('href')).toBe('?namespace=article&page=4');
    expect(second.getAttribute('aria-current')).toBe('false');

    const cancelNavigation = vi.fn((event: MouseEvent) => {
      expect(event.defaultPrevented).toBe(false);
      event.preventDefault();
    });
    window.addEventListener('click', cancelNavigation, { once: true });
    second.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true }),
    );
    expect(cancelNavigation).toHaveBeenCalledOnce();
    expect(current()).toBe('1');

    setPage(2);
    flush();
    expect(current()).toBe('2');
    expect(previous.getAttribute('href')).toBe('?namespace=article&page=1');
    expect(first.getAttribute('href')).toBe('?namespace=article&page=1');

    setDisabled(true);
    flush();
    expect(host.querySelectorAll('a[href]')).toHaveLength(0);
  } finally {
    dispose();
    host.remove();
  }
});

it('passes each control type to a custom link component and keeps disabled links inert', () => {
  const host = document.createElement('div');
  const [page, setPage] = createSignal(2);

  function RouterLink(props: PaginationLinkProps) {
    return <a {...props} data-router-link="" />;
  }

  const dispose = render(
    () => (
      <Pagination
        count={3}
        page={page()}
        getControlProps={({ type, page }) => ({
          href: `?page=${page}&from=${type}`,
          as: RouterLink,
        })}
      >
        <PaginationFirst />
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
        <PaginationLast />
      </Pagination>
    ),
    host,
  );

  try {
    flush();
    const customLinks = () => [...host.querySelectorAll('a[data-router-link]')];
    const current = () => host.querySelector('a[aria-current="page"]');
    expect(customLinks().map((link) => link.getAttribute('href'))).toEqual([
      '?page=1&from=first',
      '?page=1&from=previous',
      '?page=1&from=page',
      '?page=2&from=page',
      '?page=3&from=page',
      '?page=3&from=next',
      '?page=3&from=last',
    ]);
    expect(current()?.textContent).toBe('2');
    expect(current()?.classList).toContain('fern-pagination-control');

    setPage(3);
    flush();

    expect(current()?.textContent).toBe('3');
    expect(customLinks()[1]?.getAttribute('href')).toBe('?page=2&from=previous');
    const disabledLinks = [...host.querySelectorAll('a[aria-disabled="true"]')];
    expect(disabledLinks.map((link) => link.getAttribute('aria-label'))).toEqual([
      'Next page',
      'Last page',
    ]);
    expect(disabledLinks.every((link) => !link.hasAttribute('href'))).toBe(true);
  } finally {
    dispose();
  }
});

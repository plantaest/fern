import { dynamic, type JSX } from '@solidjs/web';
import {
  cdxIconDoubleChevronEnd,
  cdxIconDoubleChevronStart,
  cdxIconNext,
  cdxIconPrevious,
} from '@wikimedia/codex-icons';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  type Component,
  createContext,
  createMemo,
  createSignal,
  For,
  omit,
  Show,
  useContext,
} from 'solid-js';
import { buttonVariants } from '../button/button.jsx';
import { Icon } from '../icon/icon.jsx';

const paginationVariants = cva('fern-pagination', {
  variants: {
    layout: { default: null, responsive: 'fern-pagination-layout--responsive' },
    size: { sm: 'fern-pagination-size--sm', default: null, lg: 'fern-pagination-size--lg' },
  },
});

export type PaginationLayout = NonNullable<VariantProps<typeof paginationVariants>['layout']>;
export type PaginationSize = NonNullable<VariantProps<typeof paginationVariants>['size']>;
export type PaginationLinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type PaginationControlType = 'page' | keyof typeof steps;
type PaginationControlDetails = { type: PaginationControlType; page: number };
type PaginationControlLink = { href: string; as?: 'a' | Component<PaginationLinkProps> };

interface PaginationBaseProps extends Omit<JSX.HTMLAttributes<HTMLElement>, 'role'> {
  count: number;
  children: JSX.Element;
  siblingCount?: number;
  boundaryCount?: number;
  layout?: PaginationLayout;
  size?: PaginationSize;
  disabled?: boolean;
  formatLabel?: (details: { page: number; totalPages: number }) => string;
}

export type PaginationProps = PaginationBaseProps &
  (
    | {
        page?: number;
        defaultPage?: number;
        onPageChange?: (page: number) => void;
        getControlProps?: undefined;
      }
    | {
        page: number;
        getControlProps: (details: PaginationControlDetails) => PaginationControlLink;
        defaultPage?: never;
        onPageChange?: never;
      }
  );

type PaginationStepProps = Omit<
  JSX.HTMLAttributes<HTMLElement>,
  'role' | 'tabindex' | 'aria-current' | 'aria-disabled'
>;
export type PaginationFirstProps = PaginationStepProps;
export type PaginationPreviousProps = PaginationStepProps;
export type PaginationNextProps = PaginationStepProps;
export type PaginationLastProps = PaginationStepProps;

const PaginationContext = createContext<{
  count: () => number;
  page: () => number;
  siblingCount: () => number;
  boundaryCount: () => number;
  size: () => PaginationSize | undefined;
  disabled: () => boolean | undefined;
  getControlProps: () => PaginationProps['getControlProps'];
  selectPage: (page: number) => void;
  label: () => string;
}>();

function usePagination() {
  const context = useContext(PaginationContext);
  if (!context) {
    throw new Error('Pagination parts must be used within Pagination.');
  }
  return context;
}

function normalizePageCount(value = 1) {
  return Number.isSafeInteger(value) ? Math.max(0, value) : 1;
}

function pageRange(count: number, page: number, siblings: number, boundaries: number) {
  const range = (start: number, end: number) =>
    Array.from({ length: end - start + 1 }, (_, index) => start + index);
  const maxItems = 2 * (siblings + boundaries) + 3;

  if (count <= maxItems) {
    return range(1, count);
  }

  const leading = [...range(1, boundaries), 'before'];
  const trailing = ['after', ...range(count - boundaries + 1, count)];
  const edgeWindowSize = maxItems - boundaries - 1;

  if (page - siblings <= boundaries + 2) {
    return [...range(1, edgeWindowSize), ...trailing];
  }
  if (page + siblings >= count - boundaries - 1) {
    return [...leading, ...range(count - edgeWindowSize + 1, count)];
  }
  return [...leading, ...range(page - siblings, page + siblings), ...trailing];
}

export function Pagination(props: PaginationProps) {
  const rest = omit(
    props,
    'count',
    'page',
    'defaultPage',
    'onPageChange',
    'getControlProps',
    'siblingCount',
    'boundaryCount',
    'layout',
    'size',
    'disabled',
    'formatLabel',
    'class',
    'children',
  );
  const [internalPage, setInternalPage] = createSignal(props.defaultPage ?? 1);
  const count = () => (Number.isSafeInteger(props.count) ? Math.max(0, props.count) : 0);
  const page = () => {
    const value = props.page ?? internalPage();
    return Number.isSafeInteger(value) ? Math.max(1, Math.min(value, count())) : 1;
  };

  function selectPage(nextPage: number) {
    if (nextPage === page()) {
      return;
    }
    if (props.page === undefined) {
      setInternalPage(nextPage);
    }
    props.onPageChange?.(nextPage);
  }

  return (
    <Show when={count() > 0}>
      <PaginationContext
        value={{
          count,
          page,
          siblingCount: () => normalizePageCount(props.siblingCount),
          boundaryCount: () => normalizePageCount(props.boundaryCount),
          size: () => props.size,
          disabled: () => props.disabled,
          getControlProps: () => props.getControlProps,
          selectPage,
          label: () => {
            const currentPage = page();
            const totalPages = count();
            return (
              props.formatLabel?.({ page: currentPage, totalPages }) ??
              `Page ${currentPage} of ${totalPages}`
            );
          },
        }}
      >
        <nav
          aria-label={props['aria-labelledby'] ? undefined : 'Pagination'}
          {...rest}
          class={[paginationVariants({ layout: props.layout, size: props.size }), props.class]}
        >
          <ul
            class="fern-pagination-list"
            style={{ '--fern-pagination-page-digits': String(count()).length }}
          >
            {props.children}
          </ul>
        </nav>
      </PaginationContext>
    </Show>
  );
}

function PaginationControl(
  props: PaginationStepProps & { page: number; controlType: PaginationControlType },
) {
  const context = usePagination();
  const rest = omit(props, 'page', 'controlType', 'class', 'onClick');
  const isLink = () => context.getControlProps() !== undefined;
  const current = () => props.controlType === 'page' && props.page === context.page();
  const disabled = () =>
    context.disabled() ||
    props.page < 1 ||
    props.page > context.count() ||
    (props.controlType !== 'page' && props.page === context.page());
  const link = createMemo(() =>
    disabled()
      ? undefined
      : context.getControlProps()?.({ type: props.controlType, page: props.page }),
  );
  const Control = dynamic(() => (isLink() ? (link()?.as ?? 'a') : 'button')) as Component<
    JSX.HTMLAttributes<HTMLElement> & { href?: string; type?: 'button'; disabled?: boolean }
  >;

  return (
    <Control
      {...rest}
      class={[
        'fern-pagination-control',
        buttonVariants({ variant: current() ? 'solid' : 'ghost', size: context.size() }),
        props.class,
      ]}
      type={isLink() ? undefined : 'button'}
      href={link()?.href}
      disabled={isLink() ? undefined : disabled()}
      role={isLink() && disabled() ? 'link' : undefined}
      aria-disabled={isLink() && disabled() ? 'true' : undefined}
      aria-current={current() ? 'page' : isLink() ? 'false' : undefined}
      data-disabled={disabled() ? '' : undefined}
      onClick={(event) => {
        if (disabled()) {
          return;
        }

        const handler = props.onClick;
        if (typeof handler === 'function') {
          handler(event);
        } else if (handler) {
          handler[0](handler[1], event);
        }
        if (!isLink() && !event.defaultPrevented) {
          context.selectPage(props.page);
        }
      }}
    />
  );
}

export function PaginationItems() {
  const context = usePagination();

  return (
    <>
      <For
        each={pageRange(
          context.count(),
          context.page(),
          context.siblingCount(),
          context.boundaryCount(),
        )}
      >
        {(item) => (
          <li
            class="fern-pagination-item"
            aria-hidden={typeof item === 'number' ? undefined : 'true'}
          >
            {typeof item === 'number' ? (
              <PaginationControl controlType="page" page={item}>
                {item}
              </PaginationControl>
            ) : (
              <span class="fern-pagination-ellipsis">…</span>
            )}
          </li>
        )}
      </For>
      <li class="fern-pagination-label" aria-live="polite" aria-atomic="true">
        {context.label()}
      </li>
    </>
  );
}

const steps = {
  first: { label: 'First page', icon: cdxIconDoubleChevronStart, destination: () => 1 },
  previous: {
    label: 'Previous page',
    icon: cdxIconPrevious,
    destination: (page: number) => page - 1,
  },
  next: { label: 'Next page', icon: cdxIconNext, destination: (page: number) => page + 1 },
  last: {
    label: 'Last page',
    icon: cdxIconDoubleChevronEnd,
    destination: (_page: number, count: number) => count,
  },
};

function PaginationStep(props: PaginationStepProps & { step: keyof typeof steps }) {
  const context = usePagination();
  const rest = omit(props, 'step');
  const step = () => steps[props.step];

  return (
    <li data-fern-pagination-step={props.step}>
      <PaginationControl
        aria-label={step().label}
        {...rest}
        controlType={props.step}
        page={step().destination(context.page(), context.count())}
      >
        {props.children ?? <Icon icon={step().icon} class="fern-pagination-chevron" />}
      </PaginationControl>
    </li>
  );
}

export function PaginationFirst(props: PaginationFirstProps) {
  return <PaginationStep {...props} step="first" />;
}

export function PaginationPrevious(props: PaginationPreviousProps) {
  return <PaginationStep {...props} step="previous" />;
}

export function PaginationNext(props: PaginationNextProps) {
  return <PaginationStep {...props} step="next" />;
}

export function PaginationLast(props: PaginationLastProps) {
  return <PaginationStep {...props} step="last" />;
}

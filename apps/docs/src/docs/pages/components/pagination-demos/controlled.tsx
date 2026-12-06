import { Icon } from '@taxonlabs/fern/icon';
import { Pagination, PaginationNext, PaginationPrevious } from '@taxonlabs/fern/pagination';
import { cdxIconNext, cdxIconPrevious } from '@wikimedia/codex-icons';
import { createSignal } from 'solid-js';

export default function PaginationControlledDemo() {
  const totalResults = 52;
  const pageSize = 10;
  const [page, setPage] = createSignal(2);
  const first = () => (page() - 1) * pageSize + 1;
  const last = () => Math.min(page() * pageSize, totalResults);

  return (
    <div class="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <p class="text-small text-content-subtle" role="status">
        Showing {first()}–{last()} of {totalResults} results
      </p>
      <Pagination
        count={Math.ceil(totalResults / pageSize)}
        page={page()}
        onPageChange={setPage}
        aria-label="Category member pages"
      >
        <PaginationPrevious class="gap-1">
          <Icon icon={cdxIconPrevious} class="rtl:-scale-x-100" />
          Previous
        </PaginationPrevious>
        <PaginationNext class="gap-1">
          Next
          <Icon icon={cdxIconNext} class="rtl:-scale-x-100" />
        </PaginationNext>
      </Pagination>
    </div>
  );
}

import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';
import { createSignal } from 'solid-js';

export default function PaginationPageSizeDemo() {
  const totalResults = 120;
  const [page, setPage] = createSignal(1);
  const [pageSize, setPageSize] = createSignal(10);

  const totalPages = () => Math.ceil(totalResults / pageSize());
  const first = () => (page() - 1) * pageSize() + 1;
  const last = () => Math.min(page() * pageSize(), totalResults);

  return (
    <div class="flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-small">
      <Label class="flex items-center gap-2">
        Results per page
        <NativeSelect
          value={pageSize()}
          onChange={(event) => {
            setPageSize(Number(event.currentTarget.value));
            setPage(1);
          }}
        >
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
        </NativeSelect>
      </Label>

      <div class="ms-auto grid justify-items-end gap-2">
        <p class="text-content-subtle" role="status">
          Showing {first()}–{last()} of {totalResults} results
        </p>

        <Pagination
          count={totalPages()}
          page={page()}
          onPageChange={setPage}
          size="sm"
          aria-label="Article history pages"
        >
          <PaginationPrevious />
          <PaginationItems />
          <PaginationNext />
        </Pagination>
      </div>
    </div>
  );
}

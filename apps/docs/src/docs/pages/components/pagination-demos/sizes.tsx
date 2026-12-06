import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';

export default function PaginationSizesDemo() {
  return (
    <div class="grid gap-4 text-small">
      <div class="grid gap-1">
        <div>Small</div>
        <Pagination count={5} defaultPage={3} size="sm" aria-label="Small pagination">
          <PaginationPrevious />
          <PaginationItems />
          <PaginationNext />
        </Pagination>
      </div>
      <div class="grid gap-1">
        <div>Default</div>
        <Pagination count={5} defaultPage={3} aria-label="Default pagination">
          <PaginationPrevious />
          <PaginationItems />
          <PaginationNext />
        </Pagination>
      </div>
      <div class="grid gap-1">
        <div>Large</div>
        <Pagination count={5} defaultPage={3} size="lg" aria-label="Large pagination">
          <PaginationPrevious />
          <PaginationItems />
          <PaginationNext />
        </Pagination>
      </div>
    </div>
  );
}

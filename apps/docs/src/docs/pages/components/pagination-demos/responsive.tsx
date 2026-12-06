import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';

export default function PaginationResponsiveDemo() {
  return (
    <div class="w-full min-w-[min(12.5rem,100%)] max-w-md resize-x overflow-auto rounded-base border border-line-subtle p-2">
      <Pagination count={12} defaultPage={6} layout="responsive" aria-label="Watchlist pages">
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
      </Pagination>
    </div>
  );
}

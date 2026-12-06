import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';

export default function PaginationDisabledDemo() {
  return (
    <Pagination count={5} defaultPage={3} disabled aria-label="Unavailable result pages">
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
    </Pagination>
  );
}

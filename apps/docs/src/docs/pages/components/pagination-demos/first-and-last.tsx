import {
  Pagination,
  PaginationFirst,
  PaginationItems,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';

export default function PaginationFirstAndLastDemo() {
  return (
    <Pagination count={20} defaultPage={10} aria-label="Archive pages">
      <PaginationFirst />
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
      <PaginationLast />
    </Pagination>
  );
}

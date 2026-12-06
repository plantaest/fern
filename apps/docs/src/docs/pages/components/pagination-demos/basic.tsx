import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';

export default function PaginationBasicDemo() {
  return (
    <Pagination count={12} defaultPage={6} aria-label="Revision pages">
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
    </Pagination>
  );
}

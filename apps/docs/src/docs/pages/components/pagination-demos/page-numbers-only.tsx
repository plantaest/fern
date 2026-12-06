import { Pagination, PaginationItems } from '@taxonlabs/fern/pagination';

export default function PaginationPageNumbersOnlyDemo() {
  return (
    <Pagination count={5} aria-label="Recent changes pages">
      <PaginationItems />
    </Pagination>
  );
}

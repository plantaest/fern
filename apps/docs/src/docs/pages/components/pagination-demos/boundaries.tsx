import { Pagination, PaginationItems } from '@taxonlabs/fern/pagination';

export default function PaginationBoundariesDemo() {
  return (
    <div class="grid gap-4 text-small">
      <div class="grid gap-1">
        <div>1 page at each end</div>
        <Pagination count={20} defaultPage={10} size="sm" aria-label="One page at each end">
          <PaginationItems />
        </Pagination>
      </div>

      <div class="grid gap-1">
        <div>2 pages at each end</div>
        <Pagination
          count={20}
          defaultPage={10}
          boundaryCount={2}
          size="sm"
          aria-label="Two pages at each end"
        >
          <PaginationItems />
        </Pagination>
      </div>
    </div>
  );
}

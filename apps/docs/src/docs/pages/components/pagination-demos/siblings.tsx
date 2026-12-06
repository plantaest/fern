import { Pagination, PaginationItems } from '@taxonlabs/fern/pagination';

export default function PaginationSiblingsDemo() {
  return (
    <div class="grid gap-4 text-small">
      <div class="grid gap-1">
        <div>1 sibling</div>
        <Pagination count={20} defaultPage={10} size="sm" aria-label="Pages with one sibling">
          <PaginationItems />
        </Pagination>
      </div>

      <div class="grid gap-1">
        <div>2 siblings</div>
        <Pagination
          count={20}
          defaultPage={10}
          siblingCount={2}
          size="sm"
          aria-label="Pages with two siblings"
        >
          <PaginationItems />
        </Pagination>
      </div>
    </div>
  );
}

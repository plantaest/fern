import { useLocation } from '@solidjs/router';
import {
  Pagination,
  PaginationFirst,
  PaginationItems,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
} from '@taxonlabs/fern/pagination';
import { createSignal, onSettled } from 'solid-js';

export default function PaginationLinksDemo() {
  const location = useLocation();
  const [ready, setReady] = createSignal(false);
  onSettled(() => {
    setReady(true);
  });

  const page = () => Number(new URLSearchParams(ready() ? location.search : '').get('page') ?? 1);

  return (
    <Pagination
      count={5}
      page={page()}
      getControlProps={({ page }) => ({ href: `?page=${page}#links` })}
      aria-label="Search result pages"
    >
      <PaginationFirst />
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
      <PaginationLast />
    </Pagination>
  );
}

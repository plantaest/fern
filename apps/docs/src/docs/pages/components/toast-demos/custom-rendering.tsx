import { Button } from '@taxonlabs/fern/button';
import { Toast, type ToastRenderItem, toast } from '@taxonlabs/fern/toast';
import { cdxIconStar } from '@wikimedia/codex-icons';

const watchlistId = 'watchlist-refresh';

export function renderToast(item: ToastRenderItem) {
  if (item.id !== watchlistId) {
    return <Toast toast={item} />;
  }

  return (
    <Toast
      toast={item}
      icon={cdxIconStar}
      class="border-pink-600 bg-pink-100 dark:border-pink-500 dark:bg-pink-900"
    />
  );
}

export default function ToastCustomRenderingDemo() {
  return (
    <Button
      variant="surface"
      onClick={() =>
        toast.create({
          id: watchlistId,
          message: 'Your watchlist is up to date.',
          duration: 4000,
        })
      }
    >
      Refresh watchlist
    </Button>
  );
}

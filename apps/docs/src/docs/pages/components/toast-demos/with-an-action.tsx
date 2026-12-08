import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';
import { createSignal } from 'solid-js';

const watchArticleToastId = 'watch-article';

export default function ToastWithAnActionDemo() {
  const [watched, setWatched] = createSignal(false);

  function addToWatchlist() {
    setWatched(true);
    toast.create({
      id: watchArticleToastId,
      message: 'Added to your watchlist.',
      action: { label: 'Undo', onClick: () => setWatched(false) },
    });
  }

  function reset() {
    setWatched(false);
    toast.dismiss(watchArticleToastId);
  }

  return (
    <>
      <Button variant="surface" disabled={watched()} onClick={addToWatchlist}>
        {watched() ? 'Watched' : 'Watch article'}
      </Button>
      <Button variant="ghost" onClick={reset}>
        Reset
      </Button>
    </>
  );
}

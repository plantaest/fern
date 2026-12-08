import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';

function exportResults(fail: boolean) {
  return new Promise<number>((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        reject(new Error('The export service is unavailable.'));
      } else {
        resolve(42);
      }
    }, 1500);
  });
}

export default function ToastPromisesDemo() {
  function startExport(fail: boolean) {
    toast.promise(exportResults(fail), {
      id: 'search-export',
      loading: { message: 'Exporting search results…' },
      success: (count) => ({ message: `Exported ${count} results.`, duration: 4000 }),
      error: { title: 'Export failed', message: 'Try the export again.' },
    });
  }

  return (
    <>
      <Button variant="surface" onClick={() => startExport(false)}>
        Export results
      </Button>
      <Button variant="surface" onClick={() => startExport(true)}>
        Simulate an error
      </Button>
    </>
  );
}

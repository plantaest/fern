import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';
import { createSignal } from 'solid-js';

export default function ToastUpdatingDemo() {
  const [toastId, setToastId] = createSignal<string>();

  function startExport() {
    const id = toast.create({
      message: 'Exporting results…',
      loading: true,
      onClose: () => {
        setToastId((current) => (current === id ? undefined : current));
      },
    });
    setToastId(id);
  }

  function completeExport() {
    const id = toastId();
    if (!id) {
      return;
    }

    toast.update(id, {
      message: 'Export complete.',
      type: 'success',
      loading: false,
      duration: 4000,
    });
    setToastId(undefined);
  }

  return (
    <>
      <Button variant="surface" disabled={!!toastId()} onClick={startExport}>
        Start export
      </Button>
      <Button variant="surface" disabled={!toastId()} onClick={completeExport}>
        Complete export
      </Button>
    </>
  );
}

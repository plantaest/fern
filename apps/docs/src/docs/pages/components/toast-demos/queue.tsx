import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';

export default function ToastQueueDemo() {
  function addBatch() {
    for (const page of ['Hanoi', 'Huế', 'Đà Nẵng', 'Hội An', 'Đà Lạt', 'Cần Thơ']) {
      toast.create({
        id: page,
        type: 'success',
        title: page,
        message: 'Review complete.',
      });
    }
  }

  return (
    <>
      <Button variant="surface" onClick={addBatch}>
        Show six toasts
      </Button>
      <Button variant="surface" onClick={() => toast.clearQueue()}>
        Clear waiting
      </Button>
      <Button variant="surface" onClick={() => toast.clear()}>
        Clear all
      </Button>
    </>
  );
}

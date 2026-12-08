import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';

export default function ToastBasicDemo() {
  return (
    <Button
      variant="surface"
      onClick={() =>
        toast.create({
          type: 'success',
          message: 'Article published.',
          duration: 4000,
        })
      }
    >
      Publish article
    </Button>
  );
}

import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';

export default function ToastAutoDismissDemo() {
  return (
    <Button
      variant="surface"
      onClick={() =>
        toast.create({
          message: 'Search preferences saved.',
          duration: 5000,
        })
      }
    >
      Save preferences
    </Button>
  );
}

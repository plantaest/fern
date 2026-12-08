import { Button } from '@taxonlabs/fern/button';
import { toast } from '@taxonlabs/fern/toast';

export default function ToastDeduplicationDemo() {
  let revision = 0;

  function saveDraft() {
    revision += 1;
    toast.create({
      id: 'draft-save',
      type: 'success',
      message: `Draft revision ${revision} saved.`,
      duration: 5000,
    });
  }

  return (
    <Button variant="surface" onClick={saveDraft}>
      Save draft
    </Button>
  );
}

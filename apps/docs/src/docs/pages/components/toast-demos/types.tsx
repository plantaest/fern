import { Button } from '@taxonlabs/fern/button';
import { type ToastType, toast } from '@taxonlabs/fern/toast';
import { For } from 'solid-js';

const examples = [
  {
    type: 'notice',
    label: 'Notice',
    title: 'Draft saved',
    message: 'This draft is only visible to you.',
  },
  {
    type: 'success',
    label: 'Success',
    title: 'Edit published',
    message: 'Your changes are now live.',
  },
  {
    type: 'warning',
    label: 'Warning',
    title: 'Earlier revision',
    message: 'A newer revision is available.',
  },
  {
    type: 'error',
    label: 'Error',
    title: 'Export failed',
    message: 'The export file is unavailable.',
  },
] satisfies { type: ToastType; label: string; title: string; message: string }[];

export default function ToastTypesDemo() {
  return (
    <For each={examples}>
      {({ label, ...example }) => (
        <Button
          variant="surface"
          onClick={() =>
            toast.create({
              ...example,
              duration: 4000,
            })
          }
        >
          {label}
        </Button>
      )}
    </For>
  );
}

import ToastAutoDismissDemo from './toast-demos/auto-dismiss';
import autoDismissSource from './toast-demos/auto-dismiss.tsx?raw';
import ToastBasicDemo from './toast-demos/basic';
import basicSource from './toast-demos/basic.tsx?raw';
import ToastCustomRenderingDemo from './toast-demos/custom-rendering';
import customRenderingSource from './toast-demos/custom-rendering.tsx?raw';
import ToastDeduplicationDemo from './toast-demos/deduplication';
import deduplicationSource from './toast-demos/deduplication.tsx?raw';
import ToastPlacementDemo from './toast-demos/placement';
import placementSource from './toast-demos/placement.tsx?raw';
import ToastPromisesDemo from './toast-demos/promises';
import promisesSource from './toast-demos/promises.tsx?raw';
import ToastQueueDemo from './toast-demos/queue';
import queueSource from './toast-demos/queue.tsx?raw';
import ToastTypesDemo from './toast-demos/types';
import typesSource from './toast-demos/types.tsx?raw';
import ToastUpdatingDemo from './toast-demos/updating-a-toast';
import updatingSource from './toast-demos/updating-a-toast.tsx?raw';
import ToastWithAnActionDemo from './toast-demos/with-an-action';
import withAnActionSource from './toast-demos/with-an-action.tsx?raw';

export const toastBasicExample = {
  component: ToastBasicDemo,
  source: basicSource,
};

export const toastTypesExample = {
  component: ToastTypesDemo,
  source: typesSource,
};

export const toastWithAnActionExample = {
  component: ToastWithAnActionDemo,
  source: withAnActionSource,
};

export const toastAutoDismissExample = {
  component: ToastAutoDismissDemo,
  source: autoDismissSource,
};

export const toastPromisesExample = {
  component: ToastPromisesDemo,
  source: promisesSource,
};

export const toastUpdatingExample = {
  component: ToastUpdatingDemo,
  source: updatingSource,
};

export const toastDeduplicationExample = {
  component: ToastDeduplicationDemo,
  source: deduplicationSource,
};

export const toastQueueExample = {
  component: ToastQueueDemo,
  source: queueSource,
};

export const toastPlacementExample = {
  component: ToastPlacementDemo,
  source: placementSource,
};

export const toastCustomRenderingExample = {
  component: ToastCustomRenderingDemo,
  source: customRenderingSource,
};

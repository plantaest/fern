import { createContext } from 'solid-js';

export type FieldStatus = 'default' | 'error' | 'warning' | 'success';

export const FieldContext = createContext<{
  controlId: () => string;
  setInputId: (id: string | undefined) => void;
  disabled: () => boolean;
  status: () => FieldStatus;
  ariaDescribedBy: (external?: string) => string | undefined;
  register: (element: HTMLElement, id: string) => () => void;
} | null>(null);

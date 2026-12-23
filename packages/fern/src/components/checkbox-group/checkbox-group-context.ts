import { createContext } from 'solid-js';
import type { CheckboxSize, CheckboxVariant } from '../checkbox/checkbox.jsx';

export type CheckboxItem = { value: string; id: string; disabled: boolean };

export const CheckboxGroupContext = createContext<{
  values: () => string[];
  update: (values: string[]) => void;
  locked: () => boolean;
  limit: () => number | undefined;
  hasParentValues: () => boolean;
  register: (item: CheckboxItem) => () => void;
  parent: () => {
    checked: boolean;
    defaultChecked: boolean;
    indeterminate: boolean;
    disabled: boolean;
    controls: string | undefined;
  };
  toggleAll: () => void;
  name: () => string | undefined;
  variant: () => CheckboxVariant | undefined;
  size: () => CheckboxSize | undefined;
  checked: (value: string) => boolean;
  defaultChecked: (value: string) => boolean;
  disabled: (value: string) => boolean;
  change: (value: string, checked: boolean) => void;
} | null>(null);

import type { JSX } from '@solidjs/web';
import { createContext, useContext } from 'solid-js';

export const FieldsetContext = createContext<{
  legendId: () => string | undefined;
  setLegendId: (id: string | undefined) => void;
} | null>(null);

export function useGroupLabel(props: Pick<JSX.AriaAttributes, 'aria-label' | 'aria-labelledby'>) {
  const fieldset = useContext(FieldsetContext);
  return () => props['aria-labelledby'] ?? (props['aria-label'] ? undefined : fieldset?.legendId());
}

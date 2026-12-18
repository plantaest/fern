import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { withStyleVariable } from '../../internal/with-style-variable.js';

export interface AspectRatioProps extends JSX.HTMLAttributes<HTMLDivElement> {
  ratio?: number;
}

/** A frame with a width-to-height ratio. */
export function AspectRatio(props: AspectRatioProps) {
  const rest = omit(props, 'ratio', 'class', 'style');

  return (
    <div
      {...rest}
      class={['fern-aspect-ratio', props.class]}
      style={withStyleVariable(props.style, '--fern-aspect-ratio', props.ratio ?? 1)}
    />
  );
}

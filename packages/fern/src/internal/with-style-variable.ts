import type { JSX } from '@solidjs/web';

export function withStyleVariable(
  style: JSX.HTMLAttributes<HTMLElement>['style'],
  name: `--${string}`,
  value: string | number,
): JSX.CSSProperties | string {
  return typeof style === 'string' ? `${name}: ${value}; ${style}` : { [name]: value, ...style };
}

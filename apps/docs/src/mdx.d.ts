declare module '*.mdx' {
  import type { Component } from 'solid-js';

  export const frontmatter: { title: string; description: string };

  export const sections: readonly import('./docs/navigation').DocSection[];

  const Content: Component<{ theme?: 'light' | 'dark' }>;
  export default Content;
}

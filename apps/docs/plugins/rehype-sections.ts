import { valueToEstree } from 'estree-util-value-to-estree';
import type { Root } from 'hast';
import { toString as headingText } from 'hast-util-to-string';

// Run after rehype-slug. Ignore headings nested inside examples.
export default function rehypeSections() {
  return (tree: Root) => {
    const sections = tree.children.flatMap((node) => {
      if (node.type !== 'element' || (node.tagName !== 'h2' && node.tagName !== 'h3')) {
        return [];
      }

      return [
        { id: node.properties.id, title: headingText(node), level: node.tagName === 'h2' ? 2 : 3 },
      ];
    });

    const metadata = {
      type: 'mdxjsEsm',
      value: '',
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [
            {
              type: 'ExportNamedDeclaration',
              specifiers: [],
              source: null,
              declaration: {
                type: 'VariableDeclaration',
                kind: 'const',
                declarations: [
                  {
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name: 'sections' },
                    init: valueToEstree(sections),
                  },
                ],
              },
            },
          ],
        },
      },
    } as const;

    return { ...tree, children: [...tree.children, metadata] };
  };
}

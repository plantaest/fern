import { parseExpression } from '@babel/parser';
import { render } from '@solidjs/web';
import { flush } from 'solid-js';
import { afterEach, expect, it } from 'vitest';
import ButtonPage from './button.mdx';

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  document.body.innerHTML = '';
});

function selectByLabel(root: ParentNode, text: string) {
  const labels = Array.from(root.querySelectorAll('label'));
  return labels.find((label) => label.textContent === text)!.control as HTMLSelectElement;
}

function mount() {
  const host = document.createElement('div');
  document.body.append(host);
  dispose = render(() => <ButtonPage />, host);
  flush();

  return host;
}

it('keeps the playground preview and code reactive', () => {
  const host = mount();

  expect(host.querySelector('p p')).toBeNull();
  expect(host.querySelector('summary p')).toBeNull();

  const playground = host.querySelector('.playground')!;
  const variant = selectByLabel(playground, 'Variant');
  const action = selectByLabel(playground, 'Action');

  expect(playground.querySelector('pre code')?.textContent).toBe(
    '<Button>\n  Save changes\n</Button>',
  );

  variant.value = 'surface';
  variant.dispatchEvent(new Event('change', { bubbles: true }));
  action.value = 'destructive';
  action.dispatchEvent(new Event('change', { bubbles: true }));
  flush();

  expect(playground.querySelector('button')?.className).toContain('fern-button-variant--surface');
  expect(playground.querySelector('button')?.className).toContain(
    'fern-button-action--destructive',
  );
  expect(playground.querySelector('code')?.textContent).toBe(
    '<Button variant="surface" action="destructive">\n  Save changes\n</Button>',
  );

  playground.querySelector('button')?.click();
  flush();

  expect(playground.querySelector('[role="status"]')?.textContent).toBe('Clicked 1 time');

  const checkbox = playground.querySelector<HTMLInputElement>('input[type="checkbox"]')!;

  checkbox.click();
  flush();

  expect(playground.querySelector('button')?.disabled).toBe(true);
});

it('associates native labels with playground controls', () => {
  const host = mount();

  const labels = Array.from(
    host.querySelectorAll<HTMLLabelElement>('.playground .fern-field label'),
  );
  expect(labels.map((label) => label.textContent)).toEqual([
    'Variant',
    'Action',
    'Size',
    'Label',
    'Icon',
  ]);
  for (const label of labels) {
    expect(label.htmlFor).toBeTruthy();
    expect(label.control?.id).toBe(label.htmlFor);
  }
});

it('preserves the selected size when switching between text and icon-only modes', () => {
  const host = mount();

  const size = selectByLabel(host, 'Size');
  const icon = selectByLabel(host, 'Icon');
  const playground = host.querySelector('.playground')!;

  for (const value of ['sm', 'lg', 'default']) {
    size.value = value;
    size.dispatchEvent(new Event('change', { bubbles: true }));

    for (const mode of ['only', 'start', 'none']) {
      icon.value = mode;
      icon.dispatchEvent(new Event('change', { bubbles: true }));
      flush();

      const expectedSize =
        mode === 'only' ? (value === 'default' ? 'icon' : `icon-${value}`) : value;
      const button = playground.querySelector('button')!;
      const code = playground.querySelector('pre code')!.textContent!;

      expect(size.value).toBe(value);
      expect(button.classList.contains(`fern-button-size--${expectedSize}`)).toBe(
        expectedSize !== 'default',
      );
      expect(code.includes(`size="${expectedSize}"`)).toBe(expectedSize !== 'default');
      expect(button.getAttribute('aria-label')).toBe(mode === 'only' ? 'Save changes' : null);
      expect(button.querySelectorAll('svg')).toHaveLength(mode === 'none' ? 0 : 1);
    }
  }
});

it('generates valid TSX for labels with quotes and JSX characters in every icon mode', () => {
  const host = mount();

  const label = host.querySelector<HTMLInputElement>('.playground .fern-input')!;
  const icon = selectByLabel(host, 'Icon');

  for (const name of ['Save changes', "Don't save", 'Lưu thay đổi']) {
    label.value = name;
    label.dispatchEvent(new Event('input', { bubbles: true }));

    for (const mode of ['none', 'start', 'only']) {
      icon.value = mode;
      icon.dispatchEvent(new Event('change', { bubbles: true }));
      flush();

      const code = host.querySelector('.playground pre code')!.textContent!;
      expect(code).toContain(mode === 'only' ? `aria-label="${name}"` : `\n  ${name}\n`);

      const button = host.querySelector('.playground button')!;
      expect(mode === 'only' ? button.getAttribute('aria-label') : button.textContent).toBe(name);
    }
  }

  const name = `Edit 'draft' "quote" &copy; <article> {title} \\ path`;

  label.value = name;
  label.dispatchEvent(new Event('input', { bubbles: true }));

  for (const mode of ['none', 'start', 'only']) {
    icon.value = mode;
    icon.dispatchEvent(new Event('change', { bubbles: true }));
    flush();

    const code = host.querySelector('.playground pre code')!.textContent!;
    const source = parseExpression(code, { plugins: ['typescript', 'jsx'] });
    expect(source.type).toBe('JSXElement');
    if (source.type !== 'JSXElement') {
      throw new Error('Expected a JSX element');
    }

    const expressions =
      mode === 'only'
        ? source.openingElement.attributes.flatMap((attribute) =>
            attribute.type === 'JSXAttribute' &&
            attribute.name.type === 'JSXIdentifier' &&
            attribute.name.name === 'aria-label' &&
            attribute.value?.type === 'JSXExpressionContainer'
              ? [attribute.value.expression]
              : [],
          )
        : source.children.flatMap((child) =>
            child.type === 'JSXExpressionContainer' ? [child.expression] : [],
          );
    const labels = expressions.filter(
      (expression) => expression.type === 'StringLiteral' && expression.value === name,
    );

    expect(labels).toHaveLength(1);
    expect(labels[0].extra?.raw).toMatch(/^'/);

    const button = host.querySelector('.playground button')!;
    expect(mode === 'only' ? button.getAttribute('aria-label') : button.textContent).toBe(name);
  }
});

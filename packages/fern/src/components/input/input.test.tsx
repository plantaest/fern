import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it } from 'vitest';
import { Input, type InputSize, type InputVariant } from './input';

it('forwards native props, refs, styles, and Solid classes', () => {
  const [selected, setSelected] = createSignal(false);
  const host = document.createElement('div');
  let ref: HTMLInputElement | undefined;
  const dispose = render(
    () => (
      <Input
        ref={(element) => {
          ref = element;
        }}
        name="title"
        class={['custom', { selected: selected() }]}
        style={{ 'text-align': 'end' }}
      />
    ),
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;

    expect(ref).toBe(input);
    expect(input.type).toBe('text');
    expect(input.name).toBe('title');
    expect(input.style.textAlign).toBe('end');
    expect([...input.classList]).toEqual(['fern-input', 'custom']);

    setSelected(true);
    flush();

    expect(input.classList.contains('selected')).toBe(true);
  } finally {
    dispose();
  }
});

it('updates variants, sizes, and the invalid state reactively', () => {
  const [variant, setVariant] = createSignal<InputVariant>();
  const [size, setSize] = createSignal<InputSize | number>();
  const [invalid, setInvalid] = createSignal<boolean>();
  const host = document.createElement('div');
  const dispose = render(
    () => <Input variant={variant()} size={size()} aria-invalid={invalid()} />,
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;

    expect(input.hasAttribute('size')).toBe(false);
    expect(input.hasAttribute('aria-invalid')).toBe(false);

    setVariant('soft');
    setSize('lg');
    setInvalid(true);
    flush();

    expect(input.classList.contains('fern-input-variant--soft')).toBe(true);
    expect(input.classList.contains('fern-input-size--lg')).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');

    setVariant('outline');
    setSize(8);
    setInvalid(false);
    flush();

    expect(input.size).toBe(8);
    expect(input.className).toBe('fern-input');
    expect(input.getAttribute('aria-invalid')).toBe('false');

    setSize('sm');
    setInvalid(undefined);
    flush();

    expect(input.hasAttribute('size')).toBe(false);
    expect(input.classList.contains('fern-input-size--sm')).toBe(true);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  } finally {
    dispose();
  }
});

it('updates a controlled numeric value and forwards input events', () => {
  const [value, setValue] = createSignal(0);
  const host = document.createElement('div');
  document.body.append(host);

  const dispose = render(
    () => (
      <form>
        <Input
          type="number"
          name="limit"
          min={0}
          value={value()}
          onInput={(event) => setValue(event.currentTarget.valueAsNumber)}
        />
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const input = host.querySelector('input')!;

    expect(new FormData(form).get('limit')).toBe('0');

    setValue(12);
    flush();

    expect(input.valueAsNumber).toBe(12);

    input.value = '24';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    flush();

    expect(value()).toBe(24);
  } finally {
    dispose();
    host.remove();
  }
});

it('preserves native submission and reset for uncontrolled inputs', () => {
  const host = document.createElement('div');
  const dispose = render(
    () => (
      <form>
        <label for="page-title">Page title</label>
        <Input id="page-title" name="title" defaultValue="Wikipedia" />
        <Input name="namespace" defaultValue="Article" readonly />
        <Input name="disabled" defaultValue="Excluded" disabled />
        <Input name="date" type="date" defaultValue="2026-12-12" />
        <Input name="time" type="time" defaultValue="09:30" />
        <Input name="since" type="datetime-local" defaultValue="2026-12-12T09:30" />
        <Input name="week" type="week" defaultValue="2026-W50" />
        <Input name="month" type="month" defaultValue="2026-12" />
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const title = host.querySelector<HTMLInputElement>('input[name=title]')!;
    const namespace = host.querySelector<HTMLInputElement>('input[name=namespace]')!;
    const since = host.querySelector<HTMLInputElement>('input[name=since]')!;

    expect(title.labels?.[0].textContent).toBe('Page title');
    expect(namespace.readOnly).toBe(true);
    expect(Object.fromEntries(new FormData(form))).toEqual({
      title: 'Wikipedia',
      namespace: 'Article',
      date: '2026-12-12',
      time: '09:30',
      since: '2026-12-12T09:30',
      week: '2026-W50',
      month: '2026-12',
    });

    title.value = 'Wikidata';
    since.value = '2026-12-13T10:00';
    form.reset();

    expect(title.value).toBe('Wikipedia');
    expect(since.value).toBe('2026-12-12T09:30');
  } finally {
    dispose();
  }
});

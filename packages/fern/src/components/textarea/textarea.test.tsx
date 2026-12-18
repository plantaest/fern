import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it } from 'vitest';
import { Field, FieldDescription, FieldMessage } from '../field/field';
import { Fieldset } from '../fieldset/fieldset';
import { Label } from '../label/label';
import { Textarea } from './textarea';

it('forwards native props, refs, styles, and Solid classes', () => {
  const host = document.createElement('div');
  let ref: HTMLTextAreaElement | undefined;
  const dispose = render(
    () => (
      <Textarea
        ref={(element) => {
          ref = element;
        }}
        class={['note', { compact: true }]}
        style={{ color: 'blue' }}
        variant="soft"
        size="sm"
        disabled
      />
    ),
    host,
  );

  try {
    flush();
    const area = host.querySelector('textarea')!;
    expect(ref).toBe(area);
    expect(area.disabled).toBe(true);
    expect(area.style.color).toBe('blue');
    expect(
      area.matches(
        '.fern-textarea.fern-textarea-variant--soft.fern-textarea-size--sm.note.compact',
      ),
    ).toBe(true);
  } finally {
    dispose();
  }
});

it('keeps native rows and the CSS row count in sync across resize modes', () => {
  const host = document.createElement('div');
  const [autosize, setAutosize] = createSignal(false);
  const [rows, setRows] = createSignal<number>();
  const dispose = render(
    () => <Textarea rows={rows()} autosize={autosize()} style="color: red" />,
    host,
  );

  try {
    flush();
    const area = host.querySelector('textarea')!;
    const expectRows = (count: number) => {
      expect(area.rows).toBe(count);
      expect(area.style.getPropertyValue('--fern-textarea-rows')).toBe(String(count));
    };

    expectRows(3);
    expect(area.hasAttribute('data-autosize')).toBe(false);

    setAutosize(true);
    setRows(5);
    flush();
    expect(area.hasAttribute('data-autosize')).toBe(true);
    expectRows(5);
    expect(area.style.color).toBe('red');

    setAutosize(false);
    flush();
    expect(area.hasAttribute('data-autosize')).toBe(false);
    expectRows(5);

    setRows(0);
    flush();
    expectRows(3);
  } finally {
    dispose();
  }
});

it('links the label, descriptions and validation feedback through Field', () => {
  const host = document.createElement('div');
  const [error, setError] = createSignal(false);
  const dispose = render(
    () => (
      <Field status={error() ? 'error' : 'default'}>
        <Label>Reply</Label>
        <Textarea id="reply" aria-describedby="external" />
        <FieldDescription id="hint">Keep it short.</FieldDescription>
        <FieldMessage id="feedback">Enter a reply.</FieldMessage>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const area = host.querySelector('textarea')!;
    expect(area.labels?.[0].textContent).toBe('Reply');
    expect(area.getAttribute('aria-describedby')).toBe('external hint');

    setError(true);
    flush();
    expect(area.getAttribute('aria-invalid')).toBe('true');
    expect(area.getAttribute('aria-describedby')).toBe('external hint feedback');
    expect(area.disabled).toBe(false);

    setError(false);
    flush();
    expect(area.hasAttribute('aria-invalid')).toBe(false);
    expect(area.getAttribute('aria-describedby')).toBe('external hint');
  } finally {
    dispose();
  }
});

it('forwards edits and reflects controlled multiline values', () => {
  const host = document.createElement('div');
  document.body.append(host);
  const [value, setValue] = createSignal('');
  const dispose = render(
    () => <Textarea value={value()} onInput={(event) => setValue(event.currentTarget.value)} />,
    host,
  );

  try {
    flush();
    const area = host.querySelector('textarea')!;
    area.value = 'Xin chào\nHà Nội';
    area.dispatchEvent(new Event('input', { bubbles: true }));
    flush();
    expect(value()).toBe('Xin chào\nHà Nội');

    setValue('Updated');
    flush();
    expect(area.value).toBe('Updated');
  } finally {
    dispose();
    host.remove();
  }
});

it('preserves native form submission and reset for uncontrolled textareas', () => {
  const form = document.createElement('form');
  const dispose = render(
    () => (
      <>
        <Textarea name="note" defaultValue="Draft" />
        <Textarea name="source" defaultValue="Talk" readonly />
        <Fieldset disabled>
          <Textarea name="hidden" defaultValue="Excluded" />
        </Fieldset>
      </>
    ),
    form,
  );

  try {
    flush();
    const area = form.querySelector('textarea')!;
    area.value = 'First\nSecond';
    expect(Object.fromEntries(new FormData(form))).toEqual({
      note: 'First\nSecond',
      source: 'Talk',
    });

    form.reset();
    expect(area.value).toBe('Draft');
  } finally {
    dispose();
  }
});

import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it } from 'vitest';
import { Input } from '../input/input';
import { Label, LabelOptional, LabelRequired } from './label';

it('links the native label to its input and forwards Solid classes and the ref', () => {
  const host = document.createElement('div');
  let ref: HTMLLabelElement | undefined;
  const dispose = render(
    () => (
      <>
        <Label
          for="title"
          class={['title', { compact: true }]}
          ref={(element) => {
            ref = element;
          }}
        >
          Article title
        </Label>
        <Input id="title" />
      </>
    ),
    host,
  );

  try {
    flush();
    const label = host.querySelector('label')!;

    expect(ref).toBe(label);
    expect(label.control).toBe(host.querySelector('input'));
    expect(label.textContent).toBe('Article title');
    expect([...label.classList]).toEqual(['fern-label', 'title', 'compact']);
  } finally {
    dispose();
  }
});

it('shows the default optional note and preserves translated children', () => {
  const host = document.createElement('div');
  const [text, setText] = createSignal<string>();
  const dispose = render(
    () => (
      <>
        <LabelOptional />
        <LabelOptional class="note">
          <em>{text()}</em>
        </LabelOptional>
      </>
    ),
    host,
  );

  try {
    flush();
    const [defaultNote, customNote] = host.querySelectorAll('.fern-label-optional');

    expect(defaultNote.textContent).toBe('(optional)');
    expect(customNote.classList.contains('note')).toBe(true);

    for (const translation of ['(tùy chọn)', 'tùy chọn', '（任意）']) {
      setText(translation);
      flush();

      expect(customNote.querySelector('em')?.textContent).toBe(translation);
    }
  } finally {
    dispose();
  }
});

it('keeps the required marker decorative and the disabled style independent of the control', () => {
  const host = document.createElement('div');
  const [disabled, setDisabled] = createSignal(true);
  const dispose = render(
    () => (
      <>
        <Label for="name" disabled={disabled()}>
          <LabelRequired /> Name
        </Label>
        <Input id="name" />
      </>
    ),
    host,
  );

  try {
    flush();
    const label = host.querySelector('label')!;
    const input = host.querySelector('input')!;

    expect(label.textContent).toBe('* Name');
    expect(label.querySelector('.fern-label-required')?.getAttribute('aria-hidden')).toBe('true');
    expect(label.hasAttribute('data-disabled')).toBe(true);
    expect(input.disabled).toBe(false);
    expect(input.required).toBe(false);

    setDisabled(false);
    flush();

    expect(label.hasAttribute('data-disabled')).toBe(false);
  } finally {
    dispose();
  }
});

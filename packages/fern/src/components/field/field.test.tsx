import { render } from '@solidjs/web';
import { createSignal, flush, Show } from 'solid-js';
import { expect, it } from 'vitest';
import { Input } from '../input/input';
import { Label } from '../label/label';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldMessage,
  type FieldStatus,
} from './field';

it('links each label and description only to its own input across layout changes', () => {
  const host = document.createElement('div');
  const [horizontal, setHorizontal] = createSignal(false);
  const dispose = render(
    () => (
      <FieldGroup>
        <Field orientation={horizontal() ? 'horizontal' : 'vertical'}>
          <Label>Title</Label>
          <FieldContent>
            <Input />
            <FieldDescription>Enter a title.</FieldDescription>
          </FieldContent>
        </Field>
        <Field>
          <Label>Summary</Label>
          <Input />
        </Field>
      </FieldGroup>
    ),
    host,
  );

  try {
    flush();
    const [title, summary] = host.querySelectorAll('input');
    const [first, second] = host.querySelectorAll('label');
    const description = host.querySelector('.fern-field-description')!;
    expect(first.control).toBe(title);
    expect(second.control).toBe(summary);
    expect(title.id).not.toBe(summary.id);
    expect(title.getAttribute('aria-describedby')).toBe(description.id);
    expect(summary.hasAttribute('aria-describedby')).toBe(false);

    title.value = 'Hanoi';
    setHorizontal(true);
    flush();
    expect(host.querySelector('.fern-field-orientation--horizontal input')).toBe(title);
    expect(title.value).toBe('Hanoi');
  } finally {
    dispose();
  }
});

it('merges explicit IDs with conditional descriptions in reading order', () => {
  const host = document.createElement('div');
  const [show, setShow] = createSignal(false);
  const [id, setId] = createSignal('title');
  const dispose = render(
    () => (
      <Field>
        <Label>Title</Label>
        <Show when={show()}>
          <FieldDescription id="hint">Use sentence case.</FieldDescription>
        </Show>
        <Input id={id()} aria-describedby="external" />
        <FieldDescription id="limit">Up to 100 characters.</FieldDescription>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;
    const label = host.querySelector('label')!;
    expect(label.htmlFor).toBe('title');
    expect(input.getAttribute('aria-describedby')).toBe('external limit');

    setShow(true);
    setId('page-title');
    flush();
    expect(label.htmlFor).toBe('page-title');
    expect(input.getAttribute('aria-describedby')).toBe('external hint limit');

    setShow(false);
    flush();
    expect(input.getAttribute('aria-describedby')).toBe('external limit');
  } finally {
    dispose();
  }
});

it('only marks errors invalid and removes the message link on reset', () => {
  const host = document.createElement('div');
  const [status, setStatus] = createSignal<FieldStatus>('default');
  const dispose = render(
    () => (
      <Field status={status()}>
        <Input aria-describedby="help" aria-invalid="spelling" />
        <FieldDescription id="help">Check the page title.</FieldDescription>
        <FieldMessage>{status()}</FieldMessage>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;
    expect(host.querySelector('.fern-field-message')).toBeNull();
    for (const next of ['error', 'warning', 'success'] as const) {
      setStatus(next);
      flush();
      const message = host.querySelector('.fern-field-message')!;
      expect(message.classList.contains(`fern-message-type--${next}`)).toBe(true);
      expect(input.getAttribute('aria-invalid')).toBe(next === 'error' ? 'true' : 'spelling');
      expect(input.getAttribute('aria-describedby')).toBe(`help ${message.id}`);
    }
    setStatus('default');
    flush();
    expect(host.querySelector('.fern-field-message')).toBeNull();
    expect(input.getAttribute('aria-describedby')).toBe('help');

    setStatus('error');
    flush();
    const message = host.querySelector('.fern-field-message')!;
    expect(input.getAttribute('aria-describedby')).toBe(`help ${message.id}`);
  } finally {
    dispose();
  }
});

it('disables the label and control together and respects local disabled state', () => {
  const host = document.createElement('div');
  const [disabled, setDisabled] = createSignal(true);
  const [local, setLocal] = createSignal(false);
  const dispose = render(
    () => (
      <Field disabled={disabled()}>
        <Label>Title</Label>
        <Input disabled={local()} />
      </Field>
    ),
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;
    const label = host.querySelector('label')!;
    const field = host.querySelector('.fern-field')!;
    expect(field.hasAttribute('data-disabled')).toBe(true);
    expect(input.disabled).toBe(true);
    expect(label.hasAttribute('data-disabled')).toBe(true);

    setDisabled(false);
    flush();
    expect(field.hasAttribute('data-disabled')).toBe(false);
    expect(input.disabled).toBe(false);
    expect(label.hasAttribute('data-disabled')).toBe(false);

    setLocal(true);
    flush();
    expect(input.disabled).toBe(true);
  } finally {
    dispose();
  }
});

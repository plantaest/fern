import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, vi } from 'vitest';
import { Field, FieldDescription, FieldMessage } from '../field/field';
import { Label } from '../label/label';
import { Checkbox, type CheckboxSize } from './checkbox';

it('forwards input props, native events and refs and responds to a separate label', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [size, setSize] = createSignal<CheckboxSize>('sm');
  const change = vi.fn();
  let ref: HTMLInputElement | undefined;
  const dispose = render(
    () => (
      <>
        <Label for="watch">Watch this page</Label>
        <Checkbox
          id="watch"
          name="watch"
          required
          ref={(node) => {
            ref = node;
          }}
          size={size()}
          class={['watch', { visible: true }]}
          style={{ margin: '4px' }}
          onChange={(event) => change(event.currentTarget.checked)}
        />
      </>
    ),
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;
    expect(input).toBe(ref);
    expect(input.type).toBe('checkbox');
    expect(input.required).toBe(true);
    expect(input.checkValidity()).toBe(false);
    expect(input.style.margin).toBe('4px');
    expect(input.classList.contains('visible')).toBe(true);
    expect(input.classList.contains('fern-checkbox-size--sm')).toBe(true);

    host.querySelector('label')!.click();
    setSize('default');
    flush();

    expect(input.checkValidity()).toBe(true);
    expect(change).toHaveBeenCalledExactlyOnceWith(true);
    expect(input.classList.contains('fern-checkbox-size--sm')).toBe(false);
  } finally {
    dispose();
    host.remove();
  }
});

it('restores a controlled checkbox when the owner declines a change', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const change = vi.fn();
  const dispose = render(
    () => <Checkbox checked={false} onChange={(event) => change(event.currentTarget.checked)} />,
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;

    input.click();
    await Promise.resolve();
    flush();

    expect(change).toHaveBeenCalledExactlyOnceWith(true);
    expect(input.checked).toBe(false);
  } finally {
    dispose();
    host.remove();
  }
});

it('submits the native default value and restores defaultChecked without firing change', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const change = vi.fn();
  const dispose = render(
    () => (
      <form>
        <Checkbox name="watch" defaultChecked onChange={change} />
        <Checkbox name="minor" value="yes" disabled defaultChecked />
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    expect([...new FormData(form)]).toEqual([['watch', 'on']]);
    host.querySelector('input')!.click();
    flush();
    expect([...new FormData(form)]).toEqual([]);

    form.reset();
    flush();
    expect([...new FormData(form)]).toEqual([['watch', 'on']]);
    expect(change).toHaveBeenCalledTimes(1);
  } finally {
    dispose();
    host.remove();
  }
});

it('keeps mixed appearance independent of checked and lets the owner reset a controlled value', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [checked, setChecked] = createSignal(false);
  const [mixed, setMixed] = createSignal(true);
  const dispose = render(
    () => (
      <form>
        <Checkbox
          name="watch"
          checked={checked()}
          indeterminate={mixed()}
          onChange={(event) => {
            setChecked(event.currentTarget.checked);
            setMixed(false);
          }}
        />
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const input = host.querySelector('input')!;
    expect(input.indeterminate).toBe(true);
    expect(new FormData(form).has('watch')).toBe(false);

    input.click();
    flush();
    await Promise.resolve();
    expect(input.indeterminate).toBe(false);
    expect(input.checked).toBe(true);
    setMixed(true);
    flush();
    expect(input.indeterminate).toBe(true);
    expect(new FormData(form).has('watch')).toBe(true);

    form.reset();
    expect(input.checked).toBe(true);
    form.addEventListener('reset', () => setChecked(false));
    form.reset();
    flush();
    expect(input.checked).toBe(false);
  } finally {
    dispose();
    host.remove();
  }
});

it('links the wrapped label, hint and error and respects Field disabled', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [disabled, setDisabled] = createSignal(true);
  const dispose = render(
    () => (
      <Field status="error" disabled={disabled()}>
        <Label>
          <Checkbox />
          Confirm
        </Label>
        <FieldDescription id="hint">Review the edit.</FieldDescription>
        <FieldMessage id="error">Confirmation required.</FieldMessage>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const input = host.querySelector('input')!;
    const label = host.querySelector('label')!;
    expect(label.control).toBe(input);
    expect(input.getAttribute('aria-describedby')).toBe('hint error');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    label.click();
    expect(input.checked).toBe(false);

    setDisabled(false);
    flush();
    label.click();
    expect(input.checked).toBe(true);
  } finally {
    dispose();
    host.remove();
  }
});

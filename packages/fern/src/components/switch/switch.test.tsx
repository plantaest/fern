import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, onTestFinished, vi } from 'vitest';
import { Field, FieldDescription, FieldMessage } from '../field/field';
import { Label } from '../label/label';
import { Switch, type SwitchSize } from './switch';

function mount(view: Parameters<typeof render>[0]) {
  const host = document.body.appendChild(document.createElement('div'));
  const dispose = render(view, host);
  onTestFinished(() => {
    dispose();
    host.remove();
  });
  flush();
  return host;
}

it('forwards native input props, events and refs and responds to an external label', () => {
  const [size, setSize] = createSignal<SwitchSize>('sm');
  const change = vi.fn();
  let ref: HTMLInputElement | undefined;
  const host = mount(() => (
    <>
      <Label for="preview">Live preview</Label>
      <Switch
        id="preview"
        ref={(node) => {
          ref = node;
        }}
        class={['preview', { visible: true }]}
        style={{ margin: '4px' }}
        size={size()}
        required
        onChange={(event) => change(event.currentTarget.checked)}
      />
    </>
  ));

  const input = host.querySelector('input')!;
  expect(input).toBe(ref);
  expect(input.type).toBe('checkbox');
  expect(input.getAttribute('role')).toBe('switch');
  expect(input.matches('.fern-switch.fern-switch-size--sm.preview.visible')).toBe(true);
  expect(input.style.margin).toBe('4px');
  expect(input.checkValidity()).toBe(false);

  host.querySelector('label')!.click();
  setSize('default');
  flush();

  expect(input.checkValidity()).toBe(true);
  expect(input.classList.contains('fern-switch-size--sm')).toBe(false);
  expect(change).toHaveBeenCalledExactlyOnceWith(true);

  setSize('lg');
  flush();
  expect(input.classList.contains('fern-switch-size--lg')).toBe(true);
  expect(input.checked).toBe(true);
});

it('submits only enabled, checked switches and resets without a change event', () => {
  const change = vi.fn();
  const host = mount(() => (
    <form>
      <Switch name="preview" defaultChecked onChange={change} />
      <Switch name="alerts" value="email" />
      <Switch name="locked" defaultChecked disabled />
    </form>
  ));

  const form = host.querySelector('form')!;
  const [preview, alerts] = host.querySelectorAll('input');
  expect([...new FormData(form)]).toEqual([['preview', 'on']]);

  preview.click();
  alerts.click();
  expect([...new FormData(form)]).toEqual([['alerts', 'email']]);

  form.reset();
  expect([...new FormData(form)]).toEqual([['preview', 'on']]);
  expect(change).toHaveBeenCalledTimes(1);
});

it('keeps controlled state in sync and lets the owner reset it', async () => {
  const [checked, setChecked] = createSignal(false);
  const host = mount(() => (
    <form>
      <Switch checked={checked()} onChange={(event) => setChecked(event.currentTarget.checked)} />
    </form>
  ));
  const input = host.querySelector('input')!;
  const form = host.querySelector('form')!;

  input.click();
  flush();
  await Promise.resolve();
  expect(checked()).toBe(true);

  form.reset();
  expect(input.checked).toBe(true);

  form.addEventListener('reset', () => setChecked(false));
  form.reset();
  flush();
  expect(input.checked).toBe(false);
});

it('reflects external checked updates without firing change', () => {
  const [checked, setChecked] = createSignal(false);
  const change = vi.fn();
  const host = mount(() => <Switch checked={checked()} onChange={change} />);
  const input = host.querySelector('input')!;

  setChecked(true);
  flush();
  expect(input.checked).toBe(true);

  setChecked(false);
  flush();
  expect(input.checked).toBe(false);
  expect(change).not.toHaveBeenCalled();
});

it('restores the controlled value when the owner declines a change', async () => {
  const change = vi.fn();
  const host = mount(() => (
    <Switch checked={false} onChange={(event) => change(event.currentTarget.checked)} />
  ));
  const input = host.querySelector('input')!;

  input.click();
  await Promise.resolve();

  expect(change).toHaveBeenCalledExactlyOnceWith(true);
  expect(input.checked).toBe(false);
});

it('handles Enter once, respects cancellation and leaves Space to the browser', () => {
  const [disabled, setDisabled] = createSignal(false);
  const change = vi.fn();
  const host = mount(() => (
    <Switch
      disabled={disabled()}
      onChange={change}
      onKeyDown={(event) => {
        if (event.altKey) {
          event.preventDefault();
        }
      }}
    />
  ));
  const input = host.querySelector('input')!;
  const press = (key: string, init?: KeyboardEventInit) => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    input.dispatchEvent(event);
    return event.defaultPrevented;
  };

  expect(press('Enter')).toBe(true);
  expect(input.checked).toBe(true);
  expect(press('Enter', { repeat: true })).toBe(true);
  expect(press('Enter', { altKey: true })).toBe(true);
  expect(press('Enter', { isComposing: true })).toBe(false);
  expect(press(' ')).toBe(false);
  expect(change).toHaveBeenCalledTimes(1);

  setDisabled(true);
  flush();
  press('Enter');
  expect(input.checked).toBe(true);
  expect(change).toHaveBeenCalledTimes(1);
});

it('updates aria-invalid without a Field', () => {
  const [invalid, setInvalid] = createSignal<boolean | undefined>(true);
  const host = mount(() => <Switch aria-invalid={invalid()} />);
  const input = host.querySelector('input')!;

  expect(input.getAttribute('aria-invalid')).toBe('true');

  setInvalid(false);
  flush();
  expect(input.getAttribute('aria-invalid')).toBe('false');

  setInvalid(undefined);
  flush();
  expect(input.hasAttribute('aria-invalid')).toBe(false);
});

it('links the label, description and conditional error and inherits Field disabled', () => {
  const [disabled, setDisabled] = createSignal(true);
  const [invalid, setInvalid] = createSignal(false);
  const host = mount(() => (
    <Field disabled={disabled()} status={invalid() ? 'error' : 'default'}>
      <Label>
        <span>Email notifications</span>
        <Switch aria-describedby="extra" />
      </Label>
      <FieldDescription id="hint">Get updates by email.</FieldDescription>
      <FieldMessage id="error">Enable notifications first.</FieldMessage>
    </Field>
  ));

  const input = host.querySelector('input')!;
  const label = host.querySelector('label')!;
  expect(label.control).toBe(input);
  expect(input.getAttribute('aria-describedby')).toBe('extra hint');
  expect(input.disabled).toBe(true);
  label.click();
  expect(input.checked).toBe(false);

  setDisabled(false);
  setInvalid(true);
  flush();
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(input.getAttribute('aria-describedby')).toBe('extra hint error');

  label.click();
  expect(input.checked).toBe(true);
  setInvalid(false);
  flush();
  expect(input.hasAttribute('aria-invalid')).toBe(false);
  expect(input.getAttribute('aria-describedby')).toBe('extra hint');
});

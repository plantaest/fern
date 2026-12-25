import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, onTestFinished, vi } from 'vitest';
import { Field, FieldDescription, FieldMessage } from '../field/field';
import { Fieldset, FieldsetLegend } from '../fieldset/fieldset';
import { Label } from '../label/label';
import { Radio, RadioGroup } from './radio-group';

const host = document.createElement('div');

function mount(view: Parameters<typeof render>[0]) {
  document.body.appendChild(host);
  const dispose = render(view, host);
  onTestFinished(() => {
    dispose();
    host.remove();
  });
  flush();
}

it('forwards standalone input props, refs and events and resets native radios', () => {
  let ref: HTMLInputElement | undefined;
  const change = vi.fn();
  mount(() => (
    <form>
      <Label for="first">First</Label>
      <Radio
        name="order"
        value="a"
        id="first"
        required
        class="first"
        style={{ margin: '4px' }}
        ref={(node) => {
          ref = node;
        }}
        onChange={(event) => change(event.currentTarget.value)}
      />
      <Radio name="order" value="b" defaultChecked />
    </form>
  ));

  const form = host.querySelector('form')!;
  const [a, b] = host.querySelectorAll('input');
  expect(a).toBe(ref);
  expect(a.type).toBe('radio');
  expect(a.classList.contains('first')).toBe(true);
  expect(a.style.margin).toBe('4px');
  expect(a.required).toBe(true);
  expect(b.checked).toBe(true);

  host.querySelector('label')!.click();
  expect(a.checked).toBe(true);
  expect(b.checked).toBe(false);
  expect(new FormData(form).get('order')).toBe('a');

  form.reset();
  expect(b.checked).toBe(true);
  expect(change).toHaveBeenCalledExactlyOnceWith('a');
});

it('generates stable, independent names and inherits reactive group props', () => {
  const [locked, setLocked] = createSignal(false);
  let ref: HTMLDivElement | undefined;
  mount(() => (
    <form>
      <RadioGroup
        aria-label="First"
        ref={(node) => {
          ref = node;
        }}
        class="first"
        disabled={locked()}
        size="sm"
        variant={locked() ? 'default' : 'soft'}
      >
        <Radio value="a" disabled={false} />
        <Radio value="b" size="default" variant="default" disabled />
      </RadioGroup>
      <RadioGroup aria-label="Second">
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    </form>
  ));

  const form = host.querySelector('form')!;
  const [a, b, c, d] = host.querySelectorAll('input');
  const name = a.name;
  expect(ref).toBe(host.querySelector('.first[role="radiogroup"]'));
  expect(name).toBeTruthy();
  expect(b.name).toBe(name);
  expect(c.name).toBeTruthy();
  expect(c.name).toBe(d.name);
  expect(c.name).not.toBe(name);
  expect(a.matches('.fern-radio-size--sm.fern-radio-variant--soft')).toBe(true);
  expect(b.matches('.fern-radio-size--sm, .fern-radio-variant--soft')).toBe(false);

  a.click();
  b.click();
  d.click();
  expect([...new FormData(form)]).toEqual([
    [name, 'a'],
    [d.name, 'b'],
  ]);

  setLocked(true);
  flush();
  expect(a.name).toBe(name);
  expect(a.disabled).toBe(true);
  expect(a.classList.contains('fern-radio-variant--soft')).toBe(false);
  expect(new FormData(form).has(name)).toBe(false);

  setLocked(false);
  flush();
  expect(a.checked).toBe(true);
  expect(b.disabled).toBe(true);
});

it('uses native required validation and distinguishes an empty value from no selection', () => {
  const change = vi.fn();
  const item = vi.fn();
  mount(() => (
    <form>
      <RadioGroup aria-label="Namespace" name="namespace" required onChange={change}>
        <Label>
          <Radio name="ignored" value="" onChange={(event) => item(event.currentTarget.checked)} />
          All
        </Label>
        <Radio value="talk" />
      </RadioGroup>
    </form>
  ));

  const form = host.querySelector('form')!;
  expect(form.checkValidity()).toBe(false);
  expect(new FormData(form).has('namespace')).toBe(false);
  expect(host.querySelector('[role="radiogroup"]')?.getAttribute('aria-required')).toBe('true');

  host.querySelector('label')!.click();
  expect(form.checkValidity()).toBe(true);
  expect([...new FormData(form)]).toEqual([['namespace', '']]);
  expect(item).toHaveBeenCalledExactlyOnceWith(true);

  form.reset();
  expect(form.checkValidity()).toBe(false);
  expect(change).toHaveBeenCalledExactlyOnceWith('');
});

it('restores only the initial default on reset and respects cancellation', () => {
  const change = vi.fn();
  const [initial, setInitial] = createSignal('a');
  mount(() => (
    <form>
      <RadioGroup aria-label="Order" defaultValue={initial()} onChange={change}>
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    </form>
  ));

  const form = host.querySelector('form')!;
  const [a, b] = host.querySelectorAll('input');
  expect(a.checked).toBe(true);

  b.click();
  setInitial('b');
  flush();

  form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
  form.reset();
  expect(b.checked).toBe(true);

  form.reset();
  expect(a.checked).toBe(true);
  expect(change).toHaveBeenCalledExactlyOnceWith('b');
});

it('restores both controlled peers after a declined change, including standalone radios', async () => {
  const change = vi.fn();
  mount(() => (
    <form>
      <RadioGroup aria-label="Order" value="a" onChange={change}>
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
      <Radio name="sort" value="a" checked />
      <Radio name="sort" value="b" checked={false} />
    </form>
  ));

  const [a, b, c, d] = host.querySelectorAll('input');

  b.click();
  d.click();
  await Promise.resolve();
  flush();
  expect([a.checked, b.checked, c.checked, d.checked]).toEqual([true, false, true, false]);
  expect(change).toHaveBeenCalledExactlyOnceWith('b');
});

it('restores a declined selection only in the form that owns the radio', async () => {
  const name = 'filters["sort order"]';
  mount(() => (
    <>
      <form>
        <RadioGroup aria-label="First" name={name} value="a">
          <Radio value="a" />
          <Radio value="b" />
        </RadioGroup>
      </form>
      <form>
        <RadioGroup aria-label="Second" name={name} value="b">
          <Radio value="a" />
          <Radio value="b" />
        </RadioGroup>
      </form>
    </>
  ));

  const [first, second] = host.querySelectorAll('form');
  second.querySelector('input')!.click();
  await Promise.resolve();
  flush();

  expect(new FormData(first).get(name)).toBe('a');
  expect(new FormData(second).get(name)).toBe('b');
});

it('keeps a controlled group empty when the owner declines the first selection', async () => {
  const change = vi.fn();
  mount(() => (
    <RadioGroup aria-label="Order" value={null} onChange={change}>
      <Radio value="a" />
      <Radio value="b" />
    </RadioGroup>
  ));

  host.querySelector('input')!.click();
  await Promise.resolve();
  flush();

  expect(change).toHaveBeenCalledExactlyOnceWith('a');
  expect(host.querySelector(':checked')).toBeNull();
});

it('accepts controlled changes, null and empty strings and leaves reset to the owner', async () => {
  const [value, setValue] = createSignal<string | null>(null);
  const change = vi.fn((next: string) => setValue(next));
  mount(() => (
    <form>
      <RadioGroup aria-label="Order" value={value()} onChange={change}>
        <Radio value="" />
        <Radio value="b" />
      </RadioGroup>
    </form>
  ));

  const form = host.querySelector('form')!;
  const [a, b] = host.querySelectorAll('input');
  expect(form.querySelector(':checked')).toBeNull();

  b.click();
  await Promise.resolve();
  flush();
  expect(b.checked).toBe(true);
  expect(value()).toBe('b');

  setValue('');
  flush();
  form.reset();
  expect(a.checked).toBe(true);

  form.addEventListener('reset', () => setValue(null));
  form.reset();
  flush();
  expect(form.querySelector(':checked')).toBeNull();
  expect(change).toHaveBeenCalledExactlyOnceWith('b');
});

it('uses one native fieldset and separates group feedback from radio descriptions', () => {
  const [invalid, setInvalid] = createSignal(false);
  mount(() => (
    <Field as={Fieldset} status={invalid() ? 'error' : 'default'} aria-describedby="outside">
      <FieldsetLegend variant="label">Visibility</FieldsetLegend>
      <FieldDescription id="hint">Choose who can read.</FieldDescription>
      <RadioGroup aria-describedby="extra hint">
        <Field>
          <Label>
            <Radio value="public" />
            Public
          </Label>
          <FieldDescription id="details">Anyone can read.</FieldDescription>
        </Field>
        <Label>
          <Radio value="private" />
          Private
        </Label>
      </RadioGroup>
      <FieldMessage id="error">Choose an option.</FieldMessage>
    </Field>
  ));

  const root = host.querySelector('fieldset')!;
  const group = root.querySelector('.fern-radio-group')!;
  const [a, b] = host.querySelectorAll('input');
  const labels = host.querySelectorAll('label');
  expect(root.firstElementChild?.tagName).toBe('LEGEND');
  expect(group.getAttribute('role')).toBe('radiogroup');
  expect(root.querySelector('legend')!.id).toBeTruthy();
  expect(group.getAttribute('aria-labelledby')).toBe(root.querySelector('legend')!.id);
  expect(root.getAttribute('aria-describedby')).toBe('outside');
  expect(root.hasAttribute('aria-invalid')).toBe(false);
  expect(labels[0].control).toBe(a);
  expect(labels[1].control).toBe(b);
  expect(a.id).not.toBe(b.id);
  expect(a.getAttribute('aria-describedby')).toBe('details');
  expect(b.hasAttribute('aria-describedby')).toBe(false);
  expect(group.getAttribute('aria-describedby')).toBe('extra hint');
  expect(group.hasAttribute('aria-invalid')).toBe(false);

  setInvalid(true);
  flush();
  expect(root.hasAttribute('aria-invalid')).toBe(false);
  expect(group.getAttribute('aria-invalid')).toBe('true');
  expect(group.getAttribute('aria-describedby')).toBe('extra hint error');
  expect(a.hasAttribute('aria-invalid')).toBe(false);

  setInvalid(false);
  flush();
  expect(root.hasAttribute('aria-invalid')).toBe(false);
  expect(group.getAttribute('aria-describedby')).toBe('extra hint');
  expect(group.hasAttribute('aria-invalid')).toBe(false);
});

it('keeps the role and accessible name of a group inside a wider fieldset', () => {
  mount(() => (
    <Fieldset>
      <FieldsetLegend>Preferences</FieldsetLegend>
      <Field status="error" disabled>
        <span id="caption">Visibility</span>
        <RadioGroup aria-labelledby="caption">
          <Radio value="public" />
          <Radio value="private" />
        </RadioGroup>
        <FieldMessage id="message">Select a value.</FieldMessage>
      </Field>
    </Fieldset>
  ));

  const group = host.querySelector('[role="radiogroup"]')!;
  expect(group.getAttribute('aria-labelledby')).toBe('caption');
  expect(group.getAttribute('aria-describedby')).toBe('message');
  expect(group.getAttribute('aria-invalid')).toBe('true');
  expect(group.getAttribute('aria-disabled')).toBe('true');
  expect(host.querySelector('input')!.disabled).toBe(true);
});

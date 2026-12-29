import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, onTestFinished, vi } from 'vitest';
import { Button } from '../button/button';
import { Field, FieldDescription, FieldMessage } from '../field/field';
import { Input } from '../input/input';
import { Label } from '../label/label';
import { NativeSelect } from '../native-select/native-select';
import { Textarea } from '../textarea/textarea';
import { InputGroup, InputGroupAddon, type InputGroupAddonAlign } from './input-group';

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

it('forwards group and addon attributes, refs and classes as alignment changes', () => {
  const [align, setAlign] = createSignal<InputGroupAddonAlign>();
  let group: HTMLDivElement | undefined;
  let addon: HTMLDivElement | undefined;
  const host = mount(() => (
    <InputGroup ref={group} class={['custom', { active: true }]} style={{ margin: '4px' }}>
      <InputGroupAddon ref={addon} class="unit" id="unit" align={align()}>
        kg
      </InputGroupAddon>
      <Input aria-describedby="unit" />
    </InputGroup>
  ));

  expect(host.firstElementChild).toBe(group);
  expect(group?.matches('.fern-input-group.custom.active')).toBe(true);
  expect(group?.style.margin).toBe('4px');
  expect(host.querySelector('#unit')).toBe(addon);
  expect(
    addon?.matches('.fern-input-group-addon.unit.fern-input-group-addon-align--inline-start'),
  ).toBe(true);
  expect(addon?.hasAttribute('align')).toBe(false);

  for (const side of ['inline-end', 'block-start', 'block-end'] as const) {
    setAlign(side);
    flush();
    const modifiers = Array.from(addon!.classList).filter((name) =>
      name.startsWith('fern-input-group-addon-align--'),
    );
    expect(modifiers).toEqual([`fern-input-group-addon-align--${side}`]);
  }
});

it('focuses the direct control from static content and empty space, including when read-only', () => {
  const host = mount(() => (
    <InputGroup>
      <Input readonly />
      <InputGroupAddon>
        <span>https://</span>
      </InputGroupAddon>
    </InputGroup>
  ));
  const input = host.querySelector('input')!;

  host.querySelector('span')!.click();
  expect(document.activeElement).toBe(input);

  input.blur();
  host.querySelector('div')!.click();
  expect(document.activeElement).toBe(input);
});

it('focuses the current control after replacing an input with a textarea', () => {
  const [multiline, setMultiline] = createSignal(false);
  const host = mount(() => (
    <InputGroup>
      <InputGroupAddon>Summary</InputGroupAddon>
      {multiline() ? <Textarea /> : <Input />}
    </InputGroup>
  ));
  const addon = host.querySelector<HTMLElement>('.fern-input-group-addon')!;

  addon.click();
  expect(document.activeElement).toBe(host.querySelector('input'));

  setMultiline(true);
  flush();
  addon.click();
  expect(document.activeElement).toBe(host.querySelector('textarea'));
});

it('keeps clicks on nested button and link content with their actions', () => {
  const action = vi.fn();
  const host = mount(() => (
    <InputGroup>
      <Textarea />
      <InputGroupAddon align="block-end">
        <Button onClick={action}>
          <span>Preview</span>
        </Button>
        <a href="#help">
          <span>Help</span>
        </a>
      </InputGroupAddon>
    </InputGroup>
  ));
  const [buttonText, linkText] = host.querySelectorAll('span');
  const button = host.querySelector('button')!;
  button.focus();
  buttonText.click();
  expect(action).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(button);

  linkText.click();
  expect(document.activeElement).toBe(button);
});

it('lets an addon cancel automatic focus', () => {
  const cancel = vi.fn((event: MouseEvent) => event.preventDefault());
  const host = mount(() => (
    <InputGroup>
      <InputGroupAddon onClick={cancel}>https://</InputGroupAddon>
      <Input />
    </InputGroup>
  ));

  host.querySelector<HTMLElement>('.fern-input-group-addon')!.click();
  expect(cancel).toHaveBeenCalledOnce();
  expect(document.activeElement).not.toBe(host.querySelector('input'));
});

it('respects cancellation and text selection before focusing a textarea', () => {
  const click = vi.fn().mockImplementationOnce((event: MouseEvent) => event.preventDefault());
  const host = mount(() => (
    <InputGroup onClick={click}>
      <Textarea />
      <InputGroupAddon align="block-end">characters</InputGroupAddon>
    </InputGroup>
  ));
  const unit = host.querySelector<HTMLElement>('.fern-input-group-addon')!;
  const textarea = host.querySelector('textarea')!;

  unit.click();
  expect(click).toHaveBeenCalledOnce();
  expect(document.activeElement).not.toBe(textarea);

  const selection = document.getSelection()!;
  const outside = host.appendChild(document.createElement('p'));
  outside.textContent = 'Outside the group';
  selection.selectAllChildren(unit);
  try {
    unit.click();
    expect(document.activeElement).not.toBe(textarea);

    selection.selectAllChildren(outside);
    unit.click();
    expect(document.activeElement).toBe(textarea);
  } finally {
    selection.removeAllRanges();
  }

  textarea.blur();
  unit.click();
  expect(document.activeElement).toBe(textarea);
});

it('leaves Field registration and form submission to the control and disables actions independently', () => {
  const [disabled, setDisabled] = createSignal(true);
  const action = vi.fn();
  const submit = vi.fn();
  const host = mount(() => (
    <form onSubmit={submit}>
      <Field disabled={disabled()} status="error">
        <Label>Title</Label>
        <InputGroup>
          <InputGroupAddon>Page</InputGroupAddon>
          <Input name="title" defaultValue="Hanoi" />
          <InputGroupAddon align="inline-end">
            <Button onClick={action}>Copy</Button>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id="hint">Enter a title.</FieldDescription>
        <FieldMessage id="error">Page exists.</FieldMessage>
      </Field>
    </form>
  ));
  const form = host.querySelector('form')!;
  const input = host.querySelector('input')!;
  const addon = host.querySelector<HTMLElement>('.fern-input-group-addon')!;

  addon.click();
  expect(input.disabled).toBe(true);
  expect(document.activeElement).not.toBe(input);
  expect(new FormData(form).has('title')).toBe(false);
  host.querySelector('button')!.click();
  expect(action).toHaveBeenCalledOnce();
  expect(submit).not.toHaveBeenCalled();

  setDisabled(false);
  flush();
  addon.click();
  expect(document.activeElement).toBe(input);
  expect(host.querySelector('label')!.control).toBe(input);
  expect(input.getAttribute('aria-describedby')).toBe('hint error');
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect([...new FormData(form)]).toEqual([['title', 'Hanoi']]);
});

it('focuses a single select from its addon unless disabled', () => {
  const [disabled, setDisabled] = createSignal(true);
  const host = mount(() => (
    <InputGroup>
      <InputGroupAddon>Project</InputGroupAddon>
      <NativeSelect disabled={disabled()}>
        <option>Wikipedia</option>
      </NativeSelect>
    </InputGroup>
  ));
  const addon = host.querySelector<HTMLElement>('.fern-input-group-addon')!;
  const select = host.querySelector('select')!;

  addon.click();
  expect(document.activeElement).not.toBe(select);

  setDisabled(false);
  flush();
  addon.click();
  expect(document.activeElement).toBe(select);
});

it.each([{ multiple: true } as const, { rows: 3 }])(
  'skips automatic focus for NativeSelect with %o',
  (props) => {
    const host = mount(() => (
      <InputGroup>
        <InputGroupAddon>Project</InputGroupAddon>
        <NativeSelect {...props}>
          <option>Wikipedia</option>
        </NativeSelect>
      </InputGroup>
    ));
    const select = host.querySelector('select')!;

    host.querySelector<HTMLElement>('.fern-input-group-addon')!.click();
    expect(document.activeElement).not.toBe(select);
  },
);

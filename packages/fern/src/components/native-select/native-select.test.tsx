import { hydrate, render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it, onTestFinished, vi } from 'vitest';
import { Field, FieldDescription, FieldMessage } from '../field/field';
import { Fieldset } from '../fieldset/fieldset';
import { Label } from '../label/label';
import {
  NativeSelect,
  type NativeSelectCheckmark,
  type NativeSelectVariant,
} from './native-select';

it('forwards native props and updates the select classes without changing the display size', () => {
  const host = document.createElement('div');
  const [variant, setVariant] = createSignal<NativeSelectVariant>('outline');
  const compact = () => variant() !== 'outline';
  let ref: HTMLSelectElement | undefined;
  const dispose = render(
    () => (
      <NativeSelect
        ref={(element) => {
          ref = element;
        }}
        class={['custom', { compact: compact() }]}
        style={{ width: '50%' }}
        variant={variant()}
        size={compact() ? 'sm' : 'default'}
      >
        <option value="">All pages</option>
      </NativeSelect>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    expect(ref).toBe(select);
    expect(select.style.width).toBe('50%');
    expect(select.options).toHaveLength(1);
    expect(select.matches('.fern-native-select.custom')).toBe(true);
    expect(select.classList).toHaveLength(2);

    setVariant('soft');
    flush();
    expect(
      select.matches('.fern-native-select-variant--soft.fern-native-select-size--sm.compact'),
    ).toBe(true);
    expect(select.hasAttribute('size')).toBe(false);

    setVariant('ghost');
    flush();
    expect(select.classList.contains('fern-native-select-variant--ghost')).toBe(true);
    expect(select.classList.contains('fern-native-select-variant--soft')).toBe(false);
  } finally {
    dispose();
  }
});

it('preserves the selection when changing the picker and checkmark', () => {
  const host = document.createElement('div');
  const [system, setSystem] = createSignal(false);
  const [checkmark, setCheckmark] = createSignal<NativeSelectCheckmark>('end');
  const dispose = render(
    () => (
      <NativeSelect picker={system() ? 'system' : 'auto'} checkmark={checkmark()}>
        <option>Article</option>
        <option>Talk</option>
      </NativeSelect>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    select.value = 'Talk';

    expect(select.classList.contains('fern-native-select-checkmark--end')).toBe(true);
    expect(select.hasAttribute('checkmark')).toBe(false);

    setCheckmark('none');
    flush();
    expect(select.classList.contains('fern-native-select-checkmark--none')).toBe(true);
    expect(select.classList.contains('fern-native-select-checkmark--end')).toBe(false);
    expect(select.value).toBe('Talk');

    setCheckmark('start');
    setSystem(true);
    flush();
    expect(select.classList.contains('fern-native-select-picker--system')).toBe(true);
    expect(select.classList.contains('fern-native-select-checkmark--none')).toBe(false);
    expect(select.hasAttribute('picker')).toBe(false);

    setSystem(false);
    flush();
    expect(select.classList.contains('fern-native-select-picker--system')).toBe(false);
    expect(host.querySelector('select')?.value).toBe('Talk');
  } finally {
    dispose();
  }
});

it('preserves grouped options with rich content and native values', () => {
  const form = document.createElement('form');
  const description = 'The free encyclopedia';
  const dispose = render(
    () => (
      <NativeSelect name="project">
        <optgroup label="Projects">
          <legend data-sticky>Projects</legend>
          <option value="wiki" aria-description={description}>
            <span>
              Wikipedia
              <span data-description={description} />
            </span>
          </option>
        </optgroup>
      </NativeSelect>
    ),
    form,
  );

  try {
    flush();
    const select = form.querySelector('select')!;
    expect(select.querySelector('optgroup > legend[data-sticky]')?.textContent).toBe('Projects');
    expect(select.options).toHaveLength(1);

    const option = select.options[0];
    expect(option.text).toBe('Wikipedia');
    expect(
      option.querySelector('span > [data-description]')?.getAttribute('data-description'),
    ).toBe(description);
    expect(option.getAttribute('aria-description')).toBe(description);
    expect(new FormData(form).get('project')).toBe('wiki');
  } finally {
    dispose();
  }
});

it('allows reselecting the empty placeholder and respects required validation', () => {
  const form = document.createElement('form');
  const [required, setRequired] = createSignal(true);
  const dispose = render(
    () => (
      <NativeSelect name="namespace" placeholder="Select a namespace" required={required()}>
        <optgroup label="Pages">
          <option value="0">Article</option>
        </optgroup>
      </NativeSelect>
    ),
    form,
  );

  try {
    flush();
    const select = form.querySelector('select')!;
    expect(select.options[0].text).toBe('Select a namespace');
    expect(select.validity.valueMissing).toBe(true);

    select.value = '0';
    expect(new FormData(form).get('namespace')).toBe('0');
    expect(select.validity.valid).toBe(true);

    select.value = '';
    expect(select.selectedIndex).toBe(0);
    expect(select.validity.valueMissing).toBe(true);

    setRequired(false);
    flush();
    expect(select.validity.valid).toBe(true);
    expect(new FormData(form).get('namespace')).toBe('');
  } finally {
    dispose();
  }
});

it('keeps the placeholder label and empty value when it includes an icon', () => {
  const host = document.createElement('div');
  const dispose = render(
    () => (
      <NativeSelect placeholder={{ text: 'Choose a namespace', icon: <svg aria-hidden="true" /> }}>
        <option value="0">Article</option>
      </NativeSelect>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    const placeholder = select.options[0];
    expect(placeholder.querySelector('svg')).not.toBeNull();
    expect(placeholder.text).toBe('Choose a namespace');
    expect(select.value).toBe('');

    select.value = '0';
    expect(select.selectedIndex).toBe(1);
    select.value = '';
    expect(select.selectedOptions[0]).toBe(placeholder);
  } finally {
    dispose();
  }
});

it('restores a disabled placeholder on reset and keeps visibility independent', () => {
  const form = document.createElement('form');
  const [hidden, setHidden] = createSignal(false);
  const dispose = render(
    () => (
      <NativeSelect
        required
        placeholder={{ text: 'Select a format', disabled: true, hidden: hidden() }}
      >
        <option>CSV</option>
      </NativeSelect>
    ),
    form,
  );

  try {
    flush();
    const select = form.querySelector('select')!;
    const placeholder = select.options[0];
    expect(placeholder.text).toBe('Select a format');
    expect(placeholder.disabled).toBe(true);
    expect(placeholder.hidden).toBe(false);
    expect(select.validity.valueMissing).toBe(true);

    select.value = 'CSV';
    setHidden(true);
    flush();
    expect(select.options[0].hidden).toBe(true);
    expect(select.value).toBe('CSV');

    form.reset();
    expect(select.value).toBe('');
    expect(select.validity.valueMissing).toBe(true);
  } finally {
    dispose();
  }
});

it('restores the default option on form reset and omits disabled fields', () => {
  const form = document.createElement('form');
  const dispose = render(
    () => (
      <>
        <NativeSelect name="limit" placeholder="Choose a limit">
          <option>10</option>
          <option defaultSelected>25</option>
        </NativeSelect>
        <Fieldset disabled>
          <NativeSelect name="hidden">
            <option>Excluded</option>
          </NativeSelect>
        </Fieldset>
      </>
    ),
    form,
  );

  try {
    flush();
    const select = form.querySelector('select')!;
    expect(select.value).toBe('25');
    select.value = '10';
    form.reset();
    expect(Object.fromEntries(new FormData(form))).toEqual({ limit: '25' });
  } finally {
    dispose();
  }
});

it('reflects controlled values and forwards change events as strings', () => {
  const host = document.createElement('div');
  document.body.append(host);
  const [value, setValue] = createSignal<string | number>(0);
  const dispose = render(
    () => (
      <NativeSelect
        value={value()}
        onChange={(event) => setValue(event.currentTarget.value)}
        placeholder={{ text: 'Choose', hidden: true }}
      >
        <option value="0">Article</option>
        <option value="1">Talk</option>
      </NativeSelect>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    expect(select.value).toBe('0');
    expect(select.options[0].disabled).toBe(false);

    select.value = '1';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    flush();
    expect(value()).toBe('1');

    setValue('');
    flush();
    expect(select.selectedIndex).toBe(0);
  } finally {
    dispose();
    host.remove();
  }
});

it('links the Field label, description and error and inherits disabled', () => {
  const host = document.createElement('div');
  const [error, setError] = createSignal(true);
  const dispose = render(
    () => (
      <Field status={error() ? 'error' : 'default'} disabled={!error()}>
        <Label>Namespace</Label>
        <NativeSelect id="namespace" aria-describedby="hint" placeholder="Choose">
          <option>Article</option>
        </NativeSelect>
        <FieldDescription id="description">Filter by namespace.</FieldDescription>
        <FieldMessage id="error">Choose a namespace.</FieldMessage>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    expect(host.querySelector('label')?.control).toBe(select);
    expect(select.getAttribute('aria-invalid')).toBe('true');
    expect(select.getAttribute('aria-describedby')).toBe('hint description error');

    setError(false);
    flush();
    expect(select.hasAttribute('aria-invalid')).toBe(false);
    expect(select.getAttribute('aria-describedby')).toBe('hint description');
    expect(select.disabled).toBe(true);
  } finally {
    dispose();
  }
});

it('submits each selected option and restores multiple defaults on reset', () => {
  const form = document.createElement('form');
  const dispose = render(
    () => (
      <NativeSelect multiple name="ns" required size="lg">
        <option value="0" defaultSelected>
          Article
        </option>
        <option value="1">Talk</option>
        <option value="2" defaultSelected>
          User
        </option>
      </NativeSelect>
    ),
    form,
  );

  try {
    flush();
    const select = form.querySelector('select')!;
    expect(select.multiple).toBe(true);
    expect(select.classList.contains('fern-native-select-size--lg')).toBe(true);
    expect(select.size).toBe(1);
    expect(select.querySelector('selectedcontent')).toBeNull();
    expect(new FormData(form).getAll('ns')).toEqual(['0', '2']);

    select.selectedIndex = -1;
    expect(select.validity.valueMissing).toBe(true);
    expect(new FormData(form).getAll('ns')).toEqual([]);

    form.reset();
    expect(new FormData(form).getAll('ns')).toEqual(['0', '2']);
  } finally {
    dispose();
  }
});

it('syncs multiple selections with a string array', () => {
  const host = document.createElement('div');
  document.body.append(host);
  const [values, setValues] = createSignal(['0', '1']);
  const dispose = render(
    () => (
      <NativeSelect
        multiple
        value={values()}
        onChange={(event) =>
          setValues(Array.from(event.currentTarget.selectedOptions, (option) => option.value))
        }
      >
        <option value="0">Article</option>
        <option value="1">Talk</option>
      </NativeSelect>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    expect(select.selectedOptions).toHaveLength(2);
    select.options[0].selected = false;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    flush();
    expect(values()).toEqual(['1']);

    setValues([]);
    flush();
    expect(select.selectedIndex).toBe(-1);
  } finally {
    dispose();
    host.remove();
  }
});

it('keeps multiple selections when switching from a listbox to one row', () => {
  const form = document.createElement('form');
  const [rows, setRows] = createSignal(4);
  const dispose = render(
    () => (
      <NativeSelect multiple name="ns" rows={rows()}>
        <option>Article</option>
        <option>Talk</option>
        <option>User</option>
      </NativeSelect>
    ),
    form,
  );

  try {
    flush();
    const select = form.querySelector('select')!;
    expect(select.size).toBe(4);
    expect(select.querySelector('selectedcontent')).toBeNull();

    select.options[0].selected = true;
    select.options[2].selected = true;
    setRows(1);
    flush();
    expect(select.size).toBe(1);
    expect(select.querySelector('selectedcontent')).toBeNull();
    expect(new FormData(form).getAll('ns')).toEqual(['Article', 'User']);
  } finally {
    dispose();
  }
});

it('uses rows for the native listbox size independently of the visual size', () => {
  const host = document.createElement('div');
  const [rows, setRows] = createSignal(4);
  const dispose = render(
    () => (
      <NativeSelect rows={rows()} size="sm">
        <option>Article</option>
        <option>Talk</option>
      </NativeSelect>
    ),
    host,
  );

  try {
    flush();
    const select = host.querySelector('select')!;
    expect(select.size).toBe(4);
    expect(select.multiple).toBe(false);
    expect(select.classList.contains('fern-native-select-size--sm')).toBe(true);
    expect(select.hasAttribute('rows')).toBe(false);
    expect(select.querySelector('selectedcontent')).toBeNull();

    for (const count of [1, 0, -1, 1.5, NaN, Infinity]) {
      setRows(count);
      flush();
      expect(select.hasAttribute('size')).toBe(false);
      expect(select.querySelector('selectedcontent')).not.toBeNull();
    }
  } finally {
    dispose();
  }
});

it.each([
  { mode: 'single', props: { value: 0 }, expected: ['0'] },
  { mode: 'multiple', props: { multiple: true as const, value: ['0', '2'] }, expected: ['0', '2'] },
  { mode: 'empty multiple', props: { multiple: true as const, value: [] }, expected: [] },
  { mode: 'uncontrolled', props: {}, expected: ['1'] },
])('hydrates existing options ($mode)', ({ props, expected }) => {
  // Solid marks the select and the regions for its button, placeholder and options.
  vi.stubGlobal('_$HY', { r: {}, completed: new WeakSet(), events: [] });
  const host = document.body.appendChild(document.createElement('div'));
  onTestFinished(() => {
    host.remove();
    vi.unstubAllGlobals();
  });

  host.innerHTML =
    '<select _hk="1" size="3"><!--$--><!--/--><!--$--><!--/--><!--$-->' +
    '<option value="0">Article</option><option value="1">Talk</option>' +
    '<option value="2">User</option><!--/--></select>';
  const select = host.querySelector('select')!;
  select.multiple = props.multiple ?? false;
  select.value = '1';
  const options = Array.from(select.options);
  expect(select.value).toBe('1');

  const dispose = hydrate(
    () => (
      <NativeSelect rows={3} {...props}>
        {options}
      </NativeSelect>
    ),
    host,
  );
  onTestFinished(dispose);
  flush();

  expect(host.querySelector('select')).toBe(select);
  expect(Array.from(select.selectedOptions, (option) => option.value)).toEqual(expected);
});

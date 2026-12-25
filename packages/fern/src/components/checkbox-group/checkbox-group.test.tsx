import { render } from '@solidjs/web';
import { createSignal, flush, Show } from 'solid-js';
import { expect, it, vi } from 'vitest';
import { Checkbox } from '../checkbox/checkbox';
import { Field, FieldDescription, FieldMessage, type FieldStatus } from '../field/field';
import { Fieldset, FieldsetLegend } from '../fieldset/fieldset';
import { Label } from '../label/label';
import { CheckboxGroup } from './checkbox-group';

it('submits in DOM order, limits new choices and respects canceled and native resets', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const change = vi.fn();
  const dispose = render(
    () => (
      <form>
        <CheckboxGroup name="ns" defaultValue={['talk']} maxSelectedValues={2} onChange={change}>
          <Checkbox value="article" />
          <Checkbox value="talk" />
          <Checkbox value="user" />
          <Checkbox value="file" disabled />
        </CheckboxGroup>
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const submitted = () => new FormData(form).getAll('ns');
    const [article, talk, user, file] = host.querySelectorAll('input');
    expect(submitted()).toEqual(['talk']);
    article.click();
    flush();
    expect(submitted()).toEqual(['article', 'talk']);
    expect(change).toHaveBeenCalledExactlyOnceWith(['talk', 'article']);
    expect(user.disabled).toBe(true);
    user.click();
    expect(change).toHaveBeenCalledTimes(1);

    form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
    form.reset();
    await Promise.resolve();
    flush();
    expect(submitted()).toEqual(['article', 'talk']);
    expect(user.disabled).toBe(true);

    form.reset();
    await Promise.resolve();
    flush();
    expect(submitted()).toEqual(['talk']);
    expect(user.disabled).toBe(false);
    expect(file.disabled).toBe(true);
    expect(change).toHaveBeenCalledTimes(1);

    talk.click();
    flush();
    expect(change).toHaveBeenLastCalledWith([]);
  } finally {
    dispose();
    host.remove();
  }
});

it('preserves selections above the limit and allows new choices only below it', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [limit, setLimit] = createSignal(2);
  const dispose = render(
    () => (
      <CheckboxGroup defaultValue={['a', 'b', 'c']} maxSelectedValues={limit()}>
        <Checkbox value="a" />
        <Checkbox value="b" />
        <Checkbox value="c" />
        <Checkbox value="d" />
      </CheckboxGroup>
    ),
    host,
  );

  try {
    flush();
    const [a, b, c, d] = host.querySelectorAll('input');
    expect([a.checked, b.checked, c.checked]).toEqual([true, true, true]);
    expect(d.disabled).toBe(true);

    c.click();
    flush();
    expect(c.checked).toBe(false);
    expect(d.disabled).toBe(true);

    setLimit(1);
    flush();
    expect([a.checked, b.checked]).toEqual([true, true]);

    b.click();
    flush();
    expect(d.disabled).toBe(true);

    a.click();
    flush();
    expect(d.disabled).toBe(false);

    d.click();
    flush();
    expect(d.checked).toBe(true);
    expect(a.disabled).toBe(true);
  } finally {
    dispose();
    host.remove();
  }
});

it('allows a checked parent to clear choices after the selection limit drops', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [limit, setLimit] = createSignal(2);
  const dispose = render(
    () => (
      <CheckboxGroup allValues={['a', 'b']} defaultValue={['a', 'b']} maxSelectedValues={limit()}>
        <Checkbox parent />
        <Checkbox value="a" />
        <Checkbox value="b" />
      </CheckboxGroup>
    ),
    host,
  );

  try {
    flush();
    const [parent, a, b] = host.querySelectorAll('input');

    setLimit(1);
    flush();
    expect(parent.checked).toBe(true);
    expect(parent.disabled).toBe(false);

    parent.click();
    flush();
    expect([parent.checked, a.checked, b.checked]).toEqual([false, false, false]);
    expect(parent.disabled).toBe(true);
  } finally {
    dispose();
    host.remove();
  }
});

it('waits for controlled values and leaves the reset decision to the form owner', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [values, setValues] = createSignal(['a']);
  const [limit, setLimit] = createSignal(1);
  const change = vi.fn();
  const dispose = render(
    () => (
      <form>
        <CheckboxGroup value={values()} maxSelectedValues={limit()} onChange={change}>
          <Checkbox value="a" />
          <Checkbox value="b" />
        </CheckboxGroup>
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const [a, b] = host.querySelectorAll('input');
    expect(b.disabled).toBe(true);
    a.click();
    await Promise.resolve();
    flush();
    expect(change).toHaveBeenCalledExactlyOnceWith([]);
    expect(a.checked).toBe(true);

    setLimit(2);
    flush();
    expect(b.disabled).toBe(false);
    setValues(['b']);
    flush();
    form.reset();
    await Promise.resolve();
    flush();
    expect(a.checked).toBe(false);
    expect(b.checked).toBe(true);

    form.addEventListener('reset', () => setValues([]));
    form.reset();
    await Promise.resolve();
    flush();
    expect(b.checked).toBe(false);
    expect(change).toHaveBeenCalledTimes(1);
  } finally {
    dispose();
    host.remove();
  }
});

it('keeps a select-all checkbox in sync with a controlled group', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [values, setValues] = createSignal(['a']);
  const dispose = render(
    () => (
      <CheckboxGroup allValues={['a', 'b']} value={values()} onChange={setValues}>
        <Label>
          <Checkbox parent />
          All
        </Label>
        <Checkbox value="a" />
        <Checkbox value="b" />
      </CheckboxGroup>
    ),
    host,
  );

  try {
    flush();
    const [all, a, b] = host.querySelectorAll('input');
    expect(all.indeterminate).toBe(true);

    host.querySelector('label')!.click();
    flush();
    expect(all.indeterminate).toBe(false);
    expect([all.checked, a.checked, b.checked]).toEqual([true, true, true]);

    all.click();
    flush();
    expect([all.checked, a.checked, b.checked]).toEqual([false, false, false]);

    b.click();
    flush();
    expect(all.indeterminate).toBe(true);
    expect(values()).toEqual(['b']);
  } finally {
    dispose();
    host.remove();
  }
});

it('updates the parent state and aria-controls as choices mount and unmount', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [count, setCount] = createSignal(2);
  const dispose = render(
    () => (
      <CheckboxGroup allValues={['a', 'b']} defaultValue={['a']}>
        <Checkbox parent />
        <Show when={count() > 0}>
          <Checkbox value="a" id="a" />
        </Show>
        <Show when={count() > 1}>
          <Checkbox value="b" id="b" />
        </Show>
      </CheckboxGroup>
    ),
    host,
  );

  try {
    flush();
    const parent = host.querySelector('input')!;
    expect(parent.indeterminate).toBe(true);
    expect(parent.getAttribute('aria-controls')).toBe('a b');

    setCount(1);
    flush();
    expect(parent.checked).toBe(true);
    expect(parent.indeterminate).toBe(false);
    expect(parent.getAttribute('aria-controls')).toBe('a');

    setCount(2);
    flush();
    expect(parent.checked).toBe(false);
    expect(parent.indeterminate).toBe(true);
    expect(parent.getAttribute('aria-controls')).toBe('a b');

    setCount(0);
    flush();
    expect(parent.disabled).toBe(true);
    expect(parent.checked).toBe(false);
    expect(parent.indeterminate).toBe(false);
    expect(parent.hasAttribute('aria-controls')).toBe(false);
  } finally {
    dispose();
    host.remove();
  }
});

it('shares Field feedback only on the group and preserves each label association', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [disabled, setDisabled] = createSignal(true);
  const [status, setStatus] = createSignal<FieldStatus>('default');
  let ref: HTMLDivElement | undefined;
  const dispose = render(
    () => (
      <Field disabled={disabled()} status={status()}>
        <CheckboxGroup
          id="ns"
          aria-label="Namespaces"
          aria-describedby="external"
          ref={(node) => {
            ref = node;
          }}
          class="custom"
          style={{ display: 'flex' }}
          size="sm"
        >
          <Label>
            <Checkbox value="article" />
            Article
          </Label>
          <Label>
            <Checkbox value="talk" size="default" />
            Talk
          </Label>
        </CheckboxGroup>
        <FieldDescription id="hint">Choose namespaces.</FieldDescription>
        <FieldMessage id="message">Choose at least one.</FieldMessage>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const group = host.querySelector('[role="group"]')!;
    expect(group).toBe(ref);
    expect(group.getAttribute('aria-label')).toBe('Namespaces');
    expect(group.classList.contains('custom')).toBe(true);
    expect(ref?.style.display).toBe('flex');
    expect(group.getAttribute('aria-disabled')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toBe('external hint');
    const [a, b] = host.querySelectorAll('input');
    const [first, second] = host.querySelectorAll('label');
    expect([a.disabled, b.disabled]).toEqual([true, true]);
    expect(a.classList.contains('fern-checkbox-size--sm')).toBe(true);
    expect(b.classList.contains('fern-checkbox-size--sm')).toBe(false);
    expect(first.control).toBe(a);
    expect(second.control).toBe(b);

    setDisabled(false);
    setStatus('error');
    flush();
    expect(host.querySelectorAll('#ns')).toHaveLength(1);
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toBe('external hint message');
    expect(a.hasAttribute('aria-describedby')).toBe(false);
    expect(b.hasAttribute('aria-invalid')).toBe(false);
    second.click();
    flush();
    expect(b.checked).toBe(true);
    expect(a.checked).toBe(false);

    setStatus('default');
    flush();
    expect(group.hasAttribute('aria-invalid')).toBe(false);
    expect(group.getAttribute('aria-describedby')).toBe('external hint');
  } finally {
    dispose();
    host.remove();
  }
});

it('respects both native fieldset and group disabling without losing selections', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [locked, setLocked] = createSignal(true);
  const [disabled, setDisabled] = createSignal(false);
  const dispose = render(
    () => (
      <form>
        <Fieldset disabled={locked()}>
          <FieldsetLegend>Namespaces</FieldsetLegend>
          <CheckboxGroup name="ns" defaultValue={['a', 'b']} disabled={disabled()}>
            <Checkbox value="a" />
            <Checkbox value="b" disabled />
          </CheckboxGroup>
        </Fieldset>
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const submitted = () => new FormData(form).getAll('ns');
    expect(submitted()).toEqual([]);
    setLocked(false);
    setDisabled(true);
    flush();
    expect(submitted()).toEqual([]);
    setDisabled(false);
    flush();
    expect(submitted()).toEqual(['a']);
  } finally {
    dispose();
    host.remove();
  }
});

it('renders a single fieldset and separates group feedback from item descriptions', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [disabled, setDisabled] = createSignal(false);
  let ref: HTMLFieldSetElement | undefined;
  const dispose = render(
    () => (
      <Field
        as={Fieldset}
        disabled={disabled()}
        status="error"
        class="custom"
        ref={(node) => {
          ref = node;
        }}
      >
        <FieldsetLegend variant="label">Notifications</FieldsetLegend>
        <FieldDescription id="hint">Choose events.</FieldDescription>
        <CheckboxGroup aria-describedby="external">
          <Field>
            <Label>
              <Checkbox value="mentions" />
              Mentions
            </Label>
            <FieldDescription id="detail">Someone mentions you.</FieldDescription>
          </Field>
        </CheckboxGroup>
        <FieldMessage id="error">Choose at least one.</FieldMessage>
      </Field>
    ),
    host,
  );

  try {
    flush();
    const root = host.querySelector('fieldset')!;
    expect(root).toBe(host.firstElementChild);
    expect(root).toBe(ref);
    expect(root.matches('.fern-field.fern-fieldset.custom')).toBe(true);
    expect(root.firstElementChild?.matches('legend.fern-fieldset-legend-variant--label')).toBe(
      true,
    );
    const group = root.querySelector(':scope > [role="group"]')!;
    expect(root.hasAttribute('aria-describedby')).toBe(false);
    expect(group.id).toBeTruthy();
    expect(root.querySelector('legend')!.id).toBeTruthy();
    expect(group.getAttribute('aria-labelledby')).toBe(root.querySelector('legend')!.id);
    expect(group.getAttribute('aria-describedby')).toBe('external hint error');
    expect(group.getAttribute('aria-invalid')).toBe('true');
    const input = group.querySelector('input')!;
    expect(input.getAttribute('aria-describedby')).toBe('detail');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    expect(group.querySelector('label')!.control).toBe(input);

    setDisabled(true);
    flush();
    expect(root.disabled).toBe(true);
    expect(input.disabled).toBe(true);
  } finally {
    dispose();
    host.remove();
  }
});

it('preserves locked choices, counts them toward the limit and resets the parent', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [limit, setLimit] = createSignal(2);
  const [locked, setLocked] = createSignal(false);
  const change = vi.fn();
  const dispose = render(
    () => (
      <form>
        <CheckboxGroup
          name="ns"
          allValues={['a', 'b', 'c', 'd']}
          defaultValue={['a', 'c']}
          maxSelectedValues={limit()}
          onChange={change}
        >
          <Checkbox parent name="all" />
          <Checkbox value="a" disabled={locked()} />
          <Checkbox value="b" id="custom" disabled={locked()} />
          <Checkbox value="c" disabled />
          <Checkbox value="d" disabled />
        </CheckboxGroup>
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const [all, a, b, c, d] = host.querySelectorAll('input');
    expect(a.id).toBeTruthy();
    expect(all.getAttribute('aria-controls')).toBe(`${a.id} custom`);
    expect(all.disabled).toBe(true);
    expect(all.indeterminate).toBe(true);
    expect(b.disabled).toBe(true);

    setLimit(3);
    flush();
    all.click();
    flush();
    expect(change).toHaveBeenCalledExactlyOnceWith(['a', 'c', 'b']);
    expect(all.checked).toBe(true);
    expect([...new FormData(form)]).toEqual([
      ['ns', 'a'],
      ['ns', 'b'],
    ]);

    all.click();
    flush();
    expect(change).toHaveBeenLastCalledWith(['c']);
    expect([all.checked, all.indeterminate, c.checked, d.checked]).toEqual([
      false,
      false,
      true,
      false,
    ]);

    form.reset();
    await Promise.resolve();
    flush();
    expect(all.indeterminate).toBe(true);
    expect(a.checked).toBe(true);
    setLocked(true);
    flush();
    expect(all.disabled).toBe(true);
    expect(all.hasAttribute('aria-controls')).toBe(false);
    expect(all.indeterminate).toBe(false);
  } finally {
    dispose();
    host.remove();
  }
});

it('restores a mixed parent when a controlled group declines a change', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const dispose = render(
    () => (
      <CheckboxGroup allValues={['a', 'b']} value={['a']}>
        <Checkbox parent />
        <Checkbox value="a" />
        <Checkbox value="b" />
      </CheckboxGroup>
    ),
    host,
  );

  try {
    flush();
    const parent = host.querySelector('input')!;
    parent.click();
    await Promise.resolve();
    flush();
    expect(parent.checked).toBe(false);
    expect(parent.indeterminate).toBe(true);
  } finally {
    dispose();
    host.remove();
  }
});

it('scopes nested parents to their own choices within a shared selection', () => {
  const host = document.body.appendChild(document.createElement('div'));
  const [values, setValues] = createSignal(['a', 'b']);
  const [disabled, setDisabled] = createSignal(false);
  const [limit, setLimit] = createSignal(3);
  const dispose = render(
    () => (
      <CheckboxGroup
        value={values()}
        onChange={setValues}
        allValues={['a', 'b', 'c', 'd']}
        maxSelectedValues={limit()}
      >
        <Checkbox parent />
        <Checkbox value="a" id="a" />
        <CheckboxGroup nested allValues={['b', 'c']} disabled={disabled()}>
          <Checkbox parent />
          <Checkbox value="b" id="b" />
          <Checkbox value="c" id="c" />
        </CheckboxGroup>
        <CheckboxGroup allValues={['d']} value={values()}>
          <Checkbox value="d" id="d" />
        </CheckboxGroup>
      </CheckboxGroup>
    ),
    host,
  );

  try {
    flush();
    const [all, , nested, , c] = host.querySelectorAll('input');
    expect(all.getAttribute('aria-controls')).toBe('a b c');
    expect(nested.getAttribute('aria-controls')).toBe('b c');
    expect([all.indeterminate, nested.indeterminate]).toEqual([true, true]);

    nested.click();
    flush();
    expect(values()).toEqual(['a', 'b', 'c']);
    expect([all.checked, nested.checked]).toEqual([true, true]);

    all.click();
    flush();
    expect(values()).toEqual([]);
    expect(nested.checked).toBe(false);

    setLimit(2);
    flush();
    expect(all.disabled).toBe(true);
    nested.click();
    flush();
    expect(values()).toEqual(['b', 'c']);
    expect(all.indeterminate).toBe(true);

    setLimit(3);
    setDisabled(true);
    flush();
    expect(all.getAttribute('aria-controls')).toBe('a');
    expect(c.disabled).toBe(true);

    all.click();
    flush();
    expect(values()).toEqual(['b', 'c', 'a']);
    setDisabled(false);
    flush();
    all.click();
    flush();
    expect(values()).toEqual([]);
  } finally {
    dispose();
    host.remove();
  }
});

it('submits and resets nested choices through the uncontrolled outer group', async () => {
  const host = document.body.appendChild(document.createElement('div'));
  const change = vi.fn();
  const dispose = render(
    () => (
      <form>
        <CheckboxGroup
          name="ns"
          size="sm"
          allValues={['a', 'b', 'c']}
          defaultValue={['b', 'c']}
          onChange={change}
        >
          <Checkbox parent />
          <Checkbox value="a" />
          <CheckboxGroup nested allValues={['b', 'c']}>
            <Checkbox parent />
            <Checkbox value="b" />
            <Checkbox value="c" />
          </CheckboxGroup>
        </CheckboxGroup>
      </form>
    ),
    host,
  );

  try {
    flush();
    const form = host.querySelector('form')!;
    const [all, , nested, b] = form.querySelectorAll('input');
    const submitted = () => new FormData(form).getAll('ns');
    expect(all.indeterminate).toBe(true);
    expect(nested.checked).toBe(true);
    expect(b.classList.contains('fern-checkbox-size--sm')).toBe(true);
    expect(submitted()).toEqual(['b', 'c']);

    nested.click();
    flush();
    expect(change).toHaveBeenCalledExactlyOnceWith([]);
    expect(submitted()).toEqual([]);
    b.click();
    flush();
    expect(nested.indeterminate).toBe(true);
    expect(submitted()).toEqual(['b']);
    all.click();
    flush();
    expect(submitted()).toEqual(['a', 'b', 'c']);

    form.reset();
    await Promise.resolve();
    flush();
    expect(all.indeterminate).toBe(true);
    expect(nested.checked).toBe(true);
    expect(submitted()).toEqual(['b', 'c']);
    expect(change).toHaveBeenCalledTimes(3);
  } finally {
    dispose();
    host.remove();
  }
});

it('inherits reactive variants through nested groups and allows local overrides', () => {
  const host = document.createElement('div');
  const [soft, setSoft] = createSignal(true);
  const dispose = render(
    () => (
      <CheckboxGroup variant={soft() ? 'soft' : 'default'} allValues={['a', 'b', 'c']}>
        <Checkbox parent />
        <CheckboxGroup nested>
          <Checkbox value="a" />
          <Checkbox value="b" variant="default" />
        </CheckboxGroup>
        <CheckboxGroup nested variant="default">
          <Checkbox value="c" />
          <Checkbox value="d" variant="soft" />
        </CheckboxGroup>
      </CheckboxGroup>
    ),
    host,
  );

  try {
    const variants = () =>
      Array.from(host.querySelectorAll('input'), (input) =>
        input.classList.contains('fern-checkbox-variant--soft'),
      );

    flush();
    expect(variants()).toEqual([true, true, false, false, true]);
    expect(host.querySelector('[variant]')).toBeNull();

    setSoft(false);
    flush();
    expect(variants()).toEqual([false, false, false, false, true]);
  } finally {
    dispose();
  }
});

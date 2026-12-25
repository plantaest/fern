import { render } from '@solidjs/web';
import { createSignal, flush, Show } from 'solid-js';
import { expect, it } from 'vitest';
import { CheckboxGroup } from '../checkbox-group/checkbox-group';
import { Field, FieldGroup } from '../field/field';
import { Input } from '../input/input';
import { Label } from '../label/label';
import { RadioGroup } from '../radio-group/radio-group';
import { Fieldset, FieldsetLegend } from './fieldset';

it('groups fields under a native legend and keeps their individual labels', () => {
  const host = document.createElement('div');
  let ref: HTMLFieldSetElement | undefined;
  const dispose = render(
    () => (
      <Fieldset
        class={['dates', { compact: true }]}
        ref={(element) => {
          ref = element;
        }}
      >
        <FieldsetLegend>Revision dates</FieldsetLegend>
        <FieldGroup>
          <Field>
            <Label>From</Label>
            <Input type="date" />
          </Field>
          <Field>
            <Label>To</Label>
            <Input type="date" />
          </Field>
        </FieldGroup>
      </Fieldset>
    ),
    host,
  );

  try {
    flush();
    const group = host.querySelector('fieldset')!;
    const [from, to] = group.querySelectorAll('input');
    expect(ref).toBe(group);
    expect([...group.classList]).toEqual(['fern-fieldset', 'dates', 'compact']);
    expect(group.querySelector(':scope > legend:first-child')?.textContent).toBe('Revision dates');
    expect(from.labels?.[0].textContent).toBe('From');
    expect(to.labels?.[0].textContent).toBe('To');
  } finally {
    dispose();
  }
});

it('exempts the first legend and preserves individually disabled controls when re-enabled', () => {
  const form = document.createElement('form');
  const [disabled, setDisabled] = createSignal(false);
  const dispose = render(
    () => (
      <Fieldset disabled={disabled()}>
        <FieldsetLegend>
          Filters <input type="checkbox" name="enabled" checked />
        </FieldsetLegend>
        <Input name="title" defaultValue="Hanoi" />
        <Input name="namespace" defaultValue="Article" disabled />
      </Fieldset>
    ),
    form,
  );

  try {
    flush();
    const [toggle, title, namespace] = form.querySelectorAll('input');
    const values = () => Object.fromEntries(new FormData(form));
    expect(values()).toEqual({ enabled: 'on', title: 'Hanoi' });

    setDisabled(true);
    flush();
    expect(toggle.matches(':disabled')).toBe(false);
    expect(title.matches(':disabled')).toBe(true);
    expect(values()).toEqual({ enabled: 'on' });

    setDisabled(false);
    flush();
    expect(namespace.matches(':disabled')).toBe(true);
    expect(values()).toEqual({ enabled: 'on', title: 'Hanoi' });
  } finally {
    dispose();
  }
});

it('uses the current legend for unnamed groups and respects explicit names', () => {
  const host = document.createElement('div');
  const [legend, setLegend] = createSignal<string | undefined>('caption');
  const dispose = render(
    () => (
      <Field as={Fieldset}>
        <Show when={legend()}>
          <FieldsetLegend id={legend()}>Preferences</FieldsetLegend>
        </Show>
        <RadioGroup />
        <CheckboxGroup aria-label="Updates" />
        <span id="sort">Sort by</span>
        <RadioGroup aria-labelledby="sort" />
      </Field>
    ),
    host,
  );

  try {
    flush();
    const groups = host.querySelectorAll('[role]');
    const names = () => Array.from(groups, (group) => group.getAttribute('aria-labelledby'));
    expect(new Set(Array.from(groups, (group) => group.id)).size).toBe(3);
    expect(groups[1].getAttribute('aria-label')).toBe('Updates');
    expect(names()).toEqual(['caption', null, 'sort']);

    setLegend('preferences');
    flush();
    expect(names()).toEqual(['preferences', null, 'sort']);

    setLegend(undefined);
    flush();
    expect(names()).toEqual([null, null, 'sort']);
  } finally {
    dispose();
  }
});

it('scopes legends to their fieldset without leaking names to nested groups', () => {
  const host = document.createElement('div');
  const dispose = render(
    () => (
      <Fieldset>
        <FieldsetLegend id="outer">Filters</FieldsetLegend>
        <CheckboxGroup>
          <CheckboxGroup nested />
          <Fieldset>
            <FieldsetLegend id="inner">Order</FieldsetLegend>
            <RadioGroup />
          </Fieldset>
        </CheckboxGroup>
      </Fieldset>
    ),
    host,
  );

  try {
    flush();
    const [outer, nested, inner] = host.querySelectorAll('[role]');
    expect(outer.getAttribute('aria-labelledby')).toBe('outer');
    expect(nested.hasAttribute('aria-labelledby')).toBe(false);
    expect(inner.getAttribute('aria-labelledby')).toBe('inner');
  } finally {
    dispose();
  }
});

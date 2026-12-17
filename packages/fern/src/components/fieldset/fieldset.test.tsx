import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { expect, it } from 'vitest';
import { Field, FieldGroup } from '../field/field';
import { Input } from '../input/input';
import { Label } from '../label/label';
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

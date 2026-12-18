import type { JSX } from '@solidjs/web';
import { createEffect, createSignal, createUniqueId, omit, Show, useContext } from 'solid-js';
import { Message } from '../message/message.jsx';
import { FieldContext, type FieldStatus } from './field-context.js';

export type { FieldStatus };

export type FieldProps = JSX.HTMLAttributes<HTMLDivElement> & {
  status?: FieldStatus;
  disabled?: boolean;
};
export type FieldGroupProps = JSX.HTMLAttributes<HTMLDivElement>;
export type FieldDescriptionProps = JSX.HTMLAttributes<HTMLDivElement>;
export type FieldMessageProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title' | 'onClose'>;

export function Field(props: FieldProps) {
  const rest = omit(props, 'class', 'status', 'disabled', 'children');
  const fallbackId = createUniqueId();
  const [inputId, setInputId] = createSignal<string>();
  const [descriptions, setDescriptions] = createSignal<{ element: HTMLElement; id: string }[]>([]);

  function register(element: HTMLElement, id: string) {
    const entry = { element, id };
    setDescriptions((items) => [...items, entry]);
    return () => {
      setDescriptions((items) => items.filter((item) => item !== entry));
    };
  }

  function ariaDescribedBy(external?: string) {
    // A conditional description can mount before an existing one in the reading order.
    const items = [...descriptions()].sort((a, b) =>
      a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    );
    const ids = new Set(external?.split(/\s+/).filter(Boolean));
    for (const item of items) {
      ids.add(item.id);
    }
    return [...ids].join(' ') || undefined;
  }

  const context = {
    controlId: () => inputId() || fallbackId,
    setInputId,
    disabled: () => !!props.disabled,
    status: () => props.status ?? 'default',
    register,
    ariaDescribedBy,
  };

  return (
    <FieldContext value={context}>
      <div
        {...rest}
        class={['fern-field', props.class]}
        data-disabled={props.disabled ? '' : undefined}
        data-status={context.status()}
      >
        {props.children}
      </div>
    </FieldContext>
  );
}

export function FieldGroup(props: FieldGroupProps) {
  const rest = omit(props, 'class');
  return <div {...rest} class={['fern-field-group', props.class]} />;
}

function useDescription(props: FieldDescriptionProps, visible = () => true) {
  const field = useContext(FieldContext);
  const fallbackId = createUniqueId();
  const id = () => props.id || fallbackId;
  const [element, setElement] = createSignal<HTMLDivElement>();

  createEffect(
    () => ({ node: visible() && element(), id: id() }),
    ({ node, id }) => {
      if (node) {
        return field?.register(node, id);
      }
    },
  );

  return { id, setElement };
}

export function FieldDescription(props: FieldDescriptionProps) {
  const rest = omit(props, 'class', 'id', 'ref');
  const { id, setElement } = useDescription(props);

  return (
    <div
      {...rest}
      id={id()}
      ref={[setElement, props.ref]}
      class={['fern-field-description', props.class]}
    />
  );
}

export function FieldMessage(props: FieldMessageProps) {
  const field = useContext(FieldContext);
  if (!field) {
    throw new Error('FieldMessage must be used within Field.');
  }
  const rest = omit(props, 'class', 'id', 'ref');
  const type = () => {
    const status = field.status();
    return status === 'default' ? undefined : status;
  };
  const { id, setElement } = useDescription(props, () => !!type());

  return (
    <Show when={type()}>
      <Message
        {...rest}
        inline
        type={type()}
        id={id()}
        ref={[setElement, props.ref]}
        class={['fern-field-message', props.class]}
      />
    </Show>
  );
}

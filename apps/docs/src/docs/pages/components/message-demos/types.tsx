import { Message } from '@taxonlabs/fern/message';

export default function MessageTypesDemo() {
  return (
    <div class="grid w-full max-w-md gap-3">
      <Message>
        <bdi dir="ltr">This draft is only visible to you.</bdi>
      </Message>
      <Message type="success">
        <bdi dir="ltr">Your changes were published.</bdi>
      </Message>
      <Message type="warning">
        <bdi dir="ltr">This page has changed since you opened it.</bdi>
      </Message>
      <Message type="error">
        <bdi dir="ltr">Could not load search results.</bdi>
      </Message>
    </div>
  );
}

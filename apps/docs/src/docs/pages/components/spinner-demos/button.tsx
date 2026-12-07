import { Button } from '@taxonlabs/fern/button';
import { Spinner } from '@taxonlabs/fern/spinner';

export default function SpinnerButtonDemo() {
  return (
    <>
      <Button size="sm" disabled aria-busy="true">
        <Spinner size="sm" aria-hidden="true" />
        <bdi dir="ltr">Saving…</bdi>
      </Button>
      <Button disabled aria-busy="true">
        <Spinner aria-hidden="true" />
        <bdi dir="ltr">Saving…</bdi>
      </Button>
      <Button size="lg" disabled aria-busy="true">
        <Spinner size="lg" aria-hidden="true" />
        <bdi dir="ltr">Saving…</bdi>
      </Button>
    </>
  );
}

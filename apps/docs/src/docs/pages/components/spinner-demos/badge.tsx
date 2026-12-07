import { Badge } from '@taxonlabs/fern/badge';
import { Spinner } from '@taxonlabs/fern/spinner';

export default function SpinnerBadgeDemo() {
  return (
    <>
      <Badge status="progressive" size="sm">
        <Spinner size="xs" aria-hidden="true" />
        <bdi dir="ltr">Syncing…</bdi>
      </Badge>
      <Badge status="progressive">
        <Spinner size="sm" aria-hidden="true" />
        <bdi dir="ltr">Syncing…</bdi>
      </Badge>
      <Badge status="progressive" size="lg">
        <Spinner aria-hidden="true" />
        <bdi dir="ltr">Syncing…</bdi>
      </Badge>
    </>
  );
}

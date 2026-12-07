import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@taxonlabs/fern/card';

export default function CardBasicDemo() {
  return (
    <Card as="article" class="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Wiki Loves Monuments</CardTitle>
        <CardDescription>
          <bdi dir="ltr">An annual photo competition for cultural heritage.</bdi>
        </CardDescription>
      </CardHeader>
      <CardContent class="text-small">
        <bdi dir="ltr">
          Contributors photograph historic places and share their images on Wikimedia Commons.
        </bdi>
      </CardContent>
    </Card>
  );
}

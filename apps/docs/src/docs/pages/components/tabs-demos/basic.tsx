import { Tabs, TabsContent, TabsList, TabsTrigger } from '@taxonlabs/fern/tabs';

export default function TabsBasicDemo() {
  return (
    <Tabs class="w-full max-w-md" defaultValue="overview">
      <TabsList aria-label="Article workspace">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="revisions">Revisions</TabsTrigger>
        <TabsTrigger value="discussion">Discussion</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <bdi dir="ltr">Read the summary and sources for the article.</bdi>
      </TabsContent>
      <TabsContent value="revisions">
        <bdi dir="ltr">Review the latest edits to the article.</bdi>
      </TabsContent>
      <TabsContent value="discussion">
        <bdi dir="ltr">See what editors are discussing.</bdi>
      </TabsContent>
    </Tabs>
  );
}

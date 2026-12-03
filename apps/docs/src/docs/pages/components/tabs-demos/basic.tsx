import { Tabs, TabsContent, TabsList, TabsTrigger } from '@taxonlabs/fern/tabs';

export default function TabsBasicDemo() {
  return (
    <Tabs class="w-full max-w-md" defaultValue="overview">
      <TabsList aria-label="Article workspace">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="revisions">Revisions</TabsTrigger>
        <TabsTrigger value="discussion">Discussion</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Read the summary and sources for the article.</TabsContent>
      <TabsContent value="revisions">Review the latest edits to the article.</TabsContent>
      <TabsContent value="discussion">See what editors are discussing.</TabsContent>
    </Tabs>
  );
}

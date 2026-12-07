import { Tabs, TabsContent, TabsList, TabsTrigger } from '@taxonlabs/fern/tabs';

export default function TabsKeepMountedDemo() {
  return (
    <Tabs class="w-full max-w-md" defaultValue="draft">
      <TabsList aria-label="Editor workspace">
        <TabsTrigger value="draft">Draft</TabsTrigger>
        <TabsTrigger value="sources">Sources</TabsTrigger>
      </TabsList>
      <TabsContent value="draft" keepMounted class="grid gap-1">
        <label class="grid gap-1 text-small">
          Edit summary
          <input
            class="h-8 min-w-0 rounded-base border border-line-base bg-surface-base px-2 text-small"
            placeholder="Describe your changes"
          />
        </label>
      </TabsContent>
      <TabsContent value="sources">
        <bdi dir="ltr">Check the references before saving your edit.</bdi>
      </TabsContent>
    </Tabs>
  );
}

import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsVariant } from '@taxonlabs/fern/tabs';
import { For } from 'solid-js';

const variants = ['underline', 'segmented'] satisfies TabsVariant[];

export default function TabsVariantsDemo() {
  return (
    <div class="grid w-full max-w-md gap-6">
      <For each={variants}>
        {(variant) => (
          <div class="grid gap-2">
            <span class="font-mono text-small">{variant}</span>
            <Tabs defaultValue="article" variant={variant}>
              <TabsList aria-label={`Article and talk, ${variant}`}>
                <TabsTrigger value="article">Article</TabsTrigger>
                <TabsTrigger value="talk">Talk</TabsTrigger>
              </TabsList>
              <TabsContent value="article">
                <bdi dir="ltr">Read the article about the lake.</bdi>
              </TabsContent>
              <TabsContent value="talk">
                <bdi dir="ltr">Discuss changes to the article.</bdi>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </For>
    </div>
  );
}

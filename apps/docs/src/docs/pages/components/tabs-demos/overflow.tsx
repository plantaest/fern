import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsVariant } from '@taxonlabs/fern/tabs';
import { For } from 'solid-js';

const variants = ['underline', 'segmented'] satisfies TabsVariant[];
const sections = ['Recent changes', 'New pages', 'Pending edits', 'Pages needing sources'];

export default function TabsOverflowDemo() {
  return (
    <div class="grid w-full max-w-64 gap-6">
      <For each={variants}>
        {(variant) => (
          <div class="grid gap-2">
            <span class="font-mono text-small">{variant}</span>
            <Tabs defaultValue="Recent changes" variant={variant}>
              <TabsList aria-label={`Wiki activity, ${variant}`}>
                <For each={sections}>
                  {(section) => <TabsTrigger value={section}>{section}</TabsTrigger>}
                </For>
              </TabsList>
              <For each={sections}>
                {(section) => (
                  <TabsContent value={section}>
                    <bdi dir="ltr">{section} appear here.</bdi>
                  </TabsContent>
                )}
              </For>
            </Tabs>
          </div>
        )}
      </For>
    </div>
  );
}

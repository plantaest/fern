import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsVariant } from '@taxonlabs/fern/tabs';
import { For } from 'solid-js';

const variants = ['underline', 'segmented'] satisfies TabsVariant[];

export default function TabsDisabledDemo() {
  return (
    <div class="grid w-full max-w-md gap-6">
      <For each={variants}>
        {(variant) => (
          <div class="grid gap-2">
            <span class="font-mono text-small">{variant}</span>
            <Tabs defaultValue="overview" variant={variant}>
              <TabsList aria-label={`Review workspace, ${variant}`}>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="reports" disabled>
                  Reports
                </TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <bdi dir="ltr">Reports are unavailable for this page.</bdi>
              </TabsContent>
              <TabsContent value="reports">
                <bdi dir="ltr">Read the reports for this page.</bdi>
              </TabsContent>
              <TabsContent value="notes">
                <bdi dir="ltr">See notes from other reviewers.</bdi>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </For>
    </div>
  );
}

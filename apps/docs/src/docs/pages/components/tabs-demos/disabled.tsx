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
              <TabsContent value="overview">Reports are unavailable for this page.</TabsContent>
              <TabsContent value="reports">Read the reports for this page.</TabsContent>
              <TabsContent value="notes">See notes from other reviewers.</TabsContent>
            </Tabs>
          </div>
        )}
      </For>
    </div>
  );
}

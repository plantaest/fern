import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsVariant } from '@taxonlabs/fern/tabs';
import { For } from 'solid-js';

const variants = ['underline', 'segmented'] satisfies TabsVariant[];

export default function TabsOrientationDemo() {
  return (
    <div class="grid w-full max-w-md gap-6">
      <For each={variants}>
        {(variant) => (
          <Tabs defaultValue="general" orientation="vertical" variant={variant}>
            <TabsList aria-label={`Preferences, ${variant}`}>
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="editing">Editing</TabsTrigger>
              <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
            </TabsList>
            <TabsContent value="general">Set the language for your workspace.</TabsContent>
            <TabsContent value="editing">Choose your preferred editor.</TabsContent>
            <TabsContent value="watchlist">
              Choose which changes appear in your watchlist.
            </TabsContent>
          </Tabs>
        )}
      </For>
    </div>
  );
}

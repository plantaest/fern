import { Icon } from '@taxonlabs/fern/icon';
import { Tabs, TabsContent, TabsList, type TabsSize, TabsTrigger } from '@taxonlabs/fern/tabs';
import { cdxIconArticle, cdxIconHistory } from '@wikimedia/codex-icons';
import { For } from 'solid-js';

const sizes = ['sm', 'default', 'lg'] satisfies TabsSize[];

export default function TabsSizesDemo() {
  return (
    <div class="grid w-full max-w-md gap-6">
      <For each={sizes}>
        {(size) => (
          <div class="grid gap-2">
            <span class="font-mono text-small">{size}</span>
            <Tabs defaultValue="article" size={size} variant="segmented">
              <TabsList aria-label={`Article and history, ${size}`}>
                <TabsTrigger value="article">
                  <Icon icon={cdxIconArticle} />
                  Article
                </TabsTrigger>
                <TabsTrigger value="history">
                  <Icon icon={cdxIconHistory} />
                  History
                </TabsTrigger>
              </TabsList>
              <TabsContent value="article">
                <bdi dir="ltr">Read the current revision.</bdi>
              </TabsContent>
              <TabsContent value="history">
                <bdi dir="ltr">Compare earlier revisions.</bdi>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </For>
    </div>
  );
}

import { useLocation } from '@solidjs/router';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@taxonlabs/fern/tabs';
import { createSignal, onSettled } from 'solid-js';

export default function TabsLinksDemo() {
  const location = useLocation();
  const [ready, setReady] = createSignal(false);
  onSettled(() => {
    setReady(true);
  });

  const value = () =>
    ready() && new URLSearchParams(location.search).get('view') === 'history'
      ? 'history'
      : 'article';

  return (
    <Tabs class="w-full max-w-md" value={value()} activationMode="manual">
      <TabsList aria-label="Page sections with links">
        <TabsTrigger as="a" value="article" href="?view=article#links">
          Article
        </TabsTrigger>
        <TabsTrigger as="a" value="history" href="?view=history#links">
          History
        </TabsTrigger>
      </TabsList>
      <TabsContent value="article">Read the current version of the page.</TabsContent>
      <TabsContent value="history">Browse earlier versions of the page.</TabsContent>
    </Tabs>
  );
}

import { Icon } from '@taxonlabs/fern/icon';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@taxonlabs/fern/tabs';
import { cdxIconArticle, cdxIconHistory, cdxIconSpeechBubble } from '@wikimedia/codex-icons';

export default function TabsWithIconsDemo() {
  return (
    <div class="grid w-full max-w-md gap-6">
      <Tabs defaultValue="article">
        <TabsList aria-label="Page views">
          <TabsTrigger value="article">
            <Icon icon={cdxIconArticle} />
            Article
          </TabsTrigger>
          <TabsTrigger value="talk">
            <Icon icon={cdxIconSpeechBubble} />
            Talk
          </TabsTrigger>
        </TabsList>
        <TabsContent value="article">
          <bdi dir="ltr">Read the article and check its sources.</bdi>
        </TabsContent>
        <TabsContent value="talk">
          <bdi dir="ltr">Read the discussion about the article.</bdi>
        </TabsContent>
      </Tabs>
      <Tabs defaultValue="article" variant="segmented">
        <TabsList aria-label="Page tools">
          <TabsTrigger value="article" aria-label="Article">
            <Icon icon={cdxIconArticle} />
          </TabsTrigger>
          <TabsTrigger value="talk" aria-label="Talk">
            <Icon icon={cdxIconSpeechBubble} />
          </TabsTrigger>
          <TabsTrigger value="history" aria-label="History">
            <Icon icon={cdxIconHistory} />
          </TabsTrigger>
        </TabsList>
        <TabsContent value="article">
          <bdi dir="ltr">Read the current version of the article.</bdi>
        </TabsContent>
        <TabsContent value="talk">
          <bdi dir="ltr">Discuss changes to the article.</bdi>
        </TabsContent>
        <TabsContent value="history">
          <bdi dir="ltr">Browse earlier versions of the article.</bdi>
        </TabsContent>
      </Tabs>
    </div>
  );
}

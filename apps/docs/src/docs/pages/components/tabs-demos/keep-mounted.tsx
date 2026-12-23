import { Field } from '@taxonlabs/fern/field';
import { Input } from '@taxonlabs/fern/input';
import { Label } from '@taxonlabs/fern/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@taxonlabs/fern/tabs';

export default function TabsKeepMountedDemo() {
  return (
    <Tabs class="w-full max-w-md" defaultValue="draft">
      <TabsList aria-label="Editor workspace">
        <TabsTrigger value="draft">Draft</TabsTrigger>
        <TabsTrigger value="sources">Sources</TabsTrigger>
      </TabsList>
      <TabsContent value="draft" keepMounted>
        <Field>
          <Label>Edit summary</Label>
          <Input placeholder="Describe your changes" />
        </Field>
      </TabsContent>
      <TabsContent value="sources">
        <bdi dir="ltr">Check the references before saving your edit.</bdi>
      </TabsContent>
    </Tabs>
  );
}

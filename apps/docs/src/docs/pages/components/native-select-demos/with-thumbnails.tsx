import { Field, FieldGroup } from '@taxonlabs/fern/field';
import { Label } from '@taxonlabs/fern/label';
import { NativeSelect } from '@taxonlabs/fern/native-select';
import { For } from 'solid-js';

const places = [
  {
    name: 'Ashtamudi Lake',
    description: 'A lake in the Kerala backwaters',
    image: '/images/ashtamudi-mangrove.jpg',
  },
  {
    name: 'Munroe Island',
    description: 'A group of islands in Kerala',
    image: '/images/munroe-island.jpg',
  },
];

export default function NativeSelectWithThumbnailsDemo() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <Label>Thumbnail in the dropdown</Label>
        <NativeSelect checkmark="end">
          <For each={places}>
            {(place) => (
              <option value={place.name}>
                <span class="flex items-center gap-2">
                  <img
                    src={place.image}
                    alt=""
                    class="size-8 object-cover in-selected-content:hidden"
                  />
                  {place.name}
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
      <Field>
        <Label>Thumbnail in the trigger and dropdown</Label>
        <NativeSelect checkmark="end">
          <For each={places}>
            {(place) => (
              <option value={place.name} aria-description={place.description}>
                <span class="flex items-center gap-2">
                  <img
                    src={place.image}
                    alt=""
                    class="size-10 shrink-0 object-cover in-selected-content:size-5"
                  />
                  <span>
                    {place.name}
                    <span data-description={place.description} />
                  </span>
                </span>
              </option>
            )}
          </For>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}

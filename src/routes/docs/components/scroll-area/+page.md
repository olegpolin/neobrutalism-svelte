---
title: Scroll Area
description: Augments native scroll functionality for custom, cross-browser styling.
doc: https://bits-ui.com/docs/components/scroll-area
api: https://bits-ui.com/docs/components/scroll-area#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';

  const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`);
</script>

<ScrollArea class="h-72 w-48 rounded-lg border bg-card shadow-md">
  <div class="p-4 pr-7">
    <h4 class="mb-4 text-sm leading-none font-bold">Tags</h4>
    {#each tags as tag (tag)}
      <div class="text-sm">
        {tag}
      </div>
      <Separator class="my-2" />
    {/each}
  </div>
</ScrollArea>
```

## Installation

<InstallCommand name="scroll-area" />

## Usage

```svelte
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';
</script>

<ScrollArea class="h-50 w-88 rounded-lg border p-4">
  Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the
  place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but
  he couldn't seem to stop Jokester.
</ScrollArea>
```

## Horizontal

Use `orientation="horizontal"` for horizontal scrolling.

```svelte run
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';

  type Artwork = {
    artist: string;
    art: string;
  };

  const works: Artwork[] = [
    {
      artist: 'Ornella Binni',
      art: 'https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80',
    },
    {
      artist: 'Tom Byrom',
      art: 'https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80',
    },
    {
      artist: 'Vladimir Malyavko',
      art: 'https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80',
    },
  ];
</script>

<ScrollArea class="w-full max-w-96 rounded-lg border bg-card shadow-md" orientation="horizontal">
  <div class="flex w-max gap-4 p-4 pb-6">
    {#each works as artwork (artwork.artist)}
      <figure class="shrink-0">
        <div class="overflow-hidden rounded-lg border">
          <img
            src={artwork.art}
            alt="Photo by {artwork.artist}"
            class="aspect-3/4 h-fit w-fit object-cover"
            width={300}
            height={400}
          />
        </div>
        <figcaption class="pt-2 text-xs text-muted-foreground">
          Photo by
          <span class="font-bold text-foreground">
            {artwork.artist}
          </span>
        </figcaption>
      </figure>
    {/each}
  </div>
</ScrollArea>
```

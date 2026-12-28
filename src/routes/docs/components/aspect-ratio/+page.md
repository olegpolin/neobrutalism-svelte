---
title: Aspect Ratio
description: Displays content within a desired ratio.
doc: https://bits-ui.com/docs/components/aspect-ratio
api: https://bits-ui.com/docs/components/aspect-ratio#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<div class="w-full max-w-sm">
  <AspectRatio ratio={16 / 9} class="overflow-hidden rounded-lg border bg-muted">
    <img
      src="https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=800&q=80"
      alt="A bicycle on a cobbled street"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

## Installation

<InstallCommand name="aspect-ratio" />

## Usage

```svelte
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<AspectRatio ratio={16 / 9} class="overflow-hidden rounded-lg border">
  <img src="..." alt="..." class="size-full object-cover" />
</AspectRatio>
```

## Square

Use `ratio={1 / 1}` for a square. This is useful for displaying images in a square format.

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<div class="w-full max-w-48">
  <AspectRatio ratio={1 / 1} class="overflow-hidden rounded-lg border bg-muted">
    <img
      src="https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=800&q=80"
      alt="A bicycle on a cobbled street"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

## Portrait

Use `ratio={9 / 16}` for a portrait format.

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<div class="w-full max-w-40">
  <AspectRatio ratio={9 / 16} class="overflow-hidden rounded-lg border bg-muted">
    <img
      src="https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=800&q=80"
      alt="A bicycle on a cobbled street"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

---
title: Badge
description: Displays a badge or a component that looks like a badge.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex w-full flex-wrap justify-center gap-2">
  <Badge>Badge</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="destructive">Destructive</Badge>
  <Badge variant="outline">Outline</Badge>
</div>
```

## Installation

<InstallCommand name="badge" />

## Usage

```svelte
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge variant="outline">Badge</Badge>
```

## Variants

Use the `variant` prop to change the variant of the badge.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Badge>Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="destructive">Destructive</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="ghost">Ghost</Badge>
  <Badge variant="link">Link</Badge>
</div>
```

## With Icon

You can render an icon inside the badge. Use `data-icon="inline-start"` to render the icon on the left and `data-icon="inline-end"` to render the icon on the right.

```svelte run
<script lang="ts">
  import BadgeCheckIcon from '@lucide/svelte/icons/badge-check';
  import BookmarkIcon from '@lucide/svelte/icons/bookmark';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Badge variant="secondary">
    <BadgeCheckIcon data-icon="inline-start" />
    Verified
  </Badge>
  <Badge variant="outline">
    Bookmark
    <BookmarkIcon data-icon="inline-end" />
  </Badge>
</div>
```

## With Spinner

You can render a spinner inside the badge. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` prop to the spinner.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Badge variant="destructive">
    <Spinner data-icon="inline-start" />
    Deleting
  </Badge>
  <Badge variant="secondary">
    Generating
    <Spinner data-icon="inline-end" />
  </Badge>
</div>
```

## Link

Use the `href` prop to render a link as a badge.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge href="#link">Open Link <ArrowUpRightIcon data-icon="inline-end" /></Badge>
```

## Custom Colors

You can customize the colors of a badge by adding custom classes such as `bg-green-400 text-black` to the `Badge` component.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Badge class="bg-blue-400 text-black">Blue</Badge>
  <Badge class="bg-green-400 text-black">Green</Badge>
  <Badge class="bg-sky-400 text-black">Sky</Badge>
  <Badge class="bg-purple-400 text-black">Purple</Badge>
  <Badge class="bg-red-400 text-black">Red</Badge>
</div>
```

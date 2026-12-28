---
title: Skeleton
description: Use to show a placeholder while content is loading.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex items-center gap-4">
  <Skeleton class="size-12 shrink-0 rounded-full" />
  <div class="grid gap-2">
    <Skeleton class="h-4 w-44 sm:w-62.5" />
    <Skeleton class="h-4 w-36 sm:w-50" />
  </div>
</div>
```

## Installation

<InstallCommand name="skeleton" />

## Usage

```svelte
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<Skeleton class="h-5 w-25 rounded-full" />
```

## Avatar

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-fit items-center gap-4">
  <Skeleton class="size-10 shrink-0 rounded-full" />
  <div class="grid gap-2">
    <Skeleton class="h-4 w-37.5" />
    <Skeleton class="h-4 w-25" />
  </div>
</div>
```

## Card

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<Card.Root class="w-full max-w-xs">
  <Card.Header>
    <Skeleton class="h-4 w-2/3" />
    <Skeleton class="h-4 w-1/2" />
  </Card.Header>
  <Card.Content>
    <Skeleton class="aspect-video w-full" />
  </Card.Content>
</Card.Root>
```

## Text

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
  <Skeleton class="h-4 w-full" />
  <Skeleton class="h-4 w-full" />
  <Skeleton class="h-4 w-3/4" />
</div>
```

## Form

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-7">
  <div class="flex flex-col gap-3">
    <Skeleton class="h-4 w-20" />
    <Skeleton class="h-9 w-full" />
  </div>
  <div class="flex flex-col gap-3">
    <Skeleton class="h-4 w-24" />
    <Skeleton class="h-9 w-full" />
  </div>
  <Skeleton class="h-9 w-24" />
</div>
```

## Table

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-2">
  {#each { length: 5 } as _, i (i)}
    <div class="flex gap-4">
      <Skeleton class="h-4 flex-1" />
      <Skeleton class="h-4 w-24" />
      <Skeleton class="h-4 w-20" />
    </div>
  {/each}
</div>
```

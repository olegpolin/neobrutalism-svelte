---
title: Separator
description: Visually or semantically separates content.
doc: https://bits-ui.com/docs/components/separator
api: https://bits-ui.com/docs/components/separator#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex max-w-sm flex-col gap-4 text-sm">
  <div class="flex flex-col gap-1.5">
    <div class="leading-none font-bold">shadcn/ui</div>
    <div class="text-muted-foreground">The Foundation for your Design System</div>
  </div>
  <Separator />
  <div>A set of beautifully designed components that you can customize, extend, and build on.</div>
</div>
```

## Installation

<InstallCommand name="separator" />

## Usage

```svelte
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Separator />
```

## Vertical

Use `orientation="vertical"` for a vertical separator.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex h-5 items-center gap-4 text-sm">
  <div>Blog</div>
  <Separator orientation="vertical" />
  <div>Docs</div>
  <Separator orientation="vertical" />
  <div>Source</div>
</div>
```

## Menu

Vertical separators between menu items with descriptions.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex items-center gap-4 text-sm">
  <div class="flex flex-col gap-1">
    <span class="font-bold">Settings</span>
    <span class="text-xs text-muted-foreground">Manage preferences</span>
  </div>
  <Separator orientation="vertical" />
  <div class="flex flex-col gap-1">
    <span class="font-bold">Account</span>
    <span class="text-xs text-muted-foreground">Profile & security</span>
  </div>
  <Separator orientation="vertical" class="hidden md:block" />
  <div class="hidden flex-col gap-1 md:flex">
    <span class="font-bold">Help</span>
    <span class="text-xs text-muted-foreground">Support & docs</span>
  </div>
</div>
```

## List

Horizontal separators between list items.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-2 text-sm">
  <dl class="flex items-center justify-between">
    <dt>Item 1</dt>
    <dd class="text-muted-foreground">Value 1</dd>
  </dl>
  <Separator />
  <dl class="flex items-center justify-between">
    <dt>Item 2</dt>
    <dd class="text-muted-foreground">Value 2</dd>
  </dl>
  <Separator />
  <dl class="flex items-center justify-between">
    <dt>Item 3</dt>
    <dd class="text-muted-foreground">Value 3</dd>
  </dl>
</div>
```

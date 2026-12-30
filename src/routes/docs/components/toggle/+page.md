---
title: Toggle
description: A two-state button that can be either on or off.
doc: https://bits-ui.com/docs/components/toggle
api: https://bits-ui.com/docs/components/toggle#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import BookmarkIcon from '@lucide/svelte/icons/bookmark';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
  <BookmarkIcon class="group-aria-pressed/toggle:fill-current" />
  Bookmark
</Toggle>
```

## Installation

<InstallCommand name="toggle" />

## Usage

```svelte
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<Toggle>Toggle</Toggle>
```

## Outline

Use `variant="outline"` for an outline style.

```svelte run
<script lang="ts">
  import LetterBIcon from '@lucide/svelte/icons/letter-b';
  import ItalicIcon from '@lucide/svelte/icons/italic';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle variant="outline" aria-label="Toggle italic">
    <ItalicIcon />
    Italic
  </Toggle>
  <Toggle variant="outline" aria-label="Toggle bold">
    <LetterBIcon />
    Bold
  </Toggle>
</div>
```

## With Text

```svelte run
<script lang="ts">
  import ItalicIcon from '@lucide/svelte/icons/italic';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<Toggle aria-label="Toggle italic">
  <ItalicIcon />
  Italic
</Toggle>
```

## Size

Use the `size` prop to change the size of the toggle.

```svelte run
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle variant="outline" aria-label="Toggle small" size="sm">Small</Toggle>
  <Toggle variant="outline" aria-label="Toggle default" size="default">Default</Toggle>
  <Toggle variant="outline" aria-label="Toggle large" size="lg">Large</Toggle>
</div>
```

## Disabled

```svelte run
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle aria-label="Toggle disabled" disabled>Disabled</Toggle>
  <Toggle variant="outline" aria-label="Toggle disabled outline" disabled>Disabled</Toggle>
</div>
```

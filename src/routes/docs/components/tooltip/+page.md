---
title: Tooltip
description: A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
doc: https://bits-ui.com/docs/components/tooltip
api: https://bits-ui.com/docs/components/tooltip#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger class={buttonVariants({ variant: 'outline' })}>Hover</Tooltip.Trigger>
    <Tooltip.Content>
      <p>Add to library</p>
    </Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

## Installation

<InstallCommand name="tooltip" />

## Usage

The `Tooltip.Provider` component should be placed once in your root layout, wrapping all content that will contain tooltips. This ensures that only one tooltip within the provider can be open at a time.

```svelte
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';

  let { children } = $props();
</script>

<Tooltip.Provider>
  {@render children()}
</Tooltip.Provider>
```

Then use tooltips anywhere in your app:

```svelte
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Root>
  <Tooltip.Trigger>Hover</Tooltip.Trigger>
  <Tooltip.Content>
    <p>Add to library</p>
  </Tooltip.Content>
</Tooltip.Root>
```

### Nested Providers

You can nest providers to create groups with different settings. Tooltips use the closest ancestor provider. This is useful when you want instant tooltips in specific areas:

```svelte
<Tooltip.Provider delayDuration={0}>
  <!-- Tooltips here will open instantly -->
</Tooltip.Provider>
```

## Side

Use the `side` prop to change the position of the tooltip.

```svelte run
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  const sides = ['left', 'top', 'bottom', 'right'] as const;
</script>

<Tooltip.Provider>
  <div class="flex flex-wrap justify-center gap-4">
    {#each sides as side (side)}
      <Tooltip.Root>
        <Tooltip.Trigger class={buttonVariants({ variant: 'outline', class: 'capitalize' })}>
          {side}
        </Tooltip.Trigger>
        <Tooltip.Content {side}>
          <p>Add to library</p>
        </Tooltip.Content>
      </Tooltip.Root>
    {/each}
  </div>
</Tooltip.Provider>
```

## With Keyboard Shortcut

```svelte run
<script lang="ts">
  import SaveIcon from '@lucide/svelte/icons/save';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Kbd } from '#lib/components/ui/kbd/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger
      aria-label="Save"
      class={buttonVariants({ variant: 'outline', size: 'icon-sm' })}
    >
      <SaveIcon />
    </Tooltip.Trigger>
    <Tooltip.Content>Save Changes <Kbd>S</Kbd></Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

## Disabled Button

Show a tooltip on a disabled button by wrapping it with a span.

```svelte run
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <span {...props} class="inline-block w-fit">
          <Button variant="outline" disabled>Disabled</Button>
        </span>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>
      <p>This feature is currently unavailable</p>
    </Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

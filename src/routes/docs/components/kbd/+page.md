---
title: Kbd
description: Used to display textual user input from keyboard.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<div class="flex flex-col items-center gap-4">
  <Kbd.Group>
    <Kbd.Root>⌘</Kbd.Root>
    <Kbd.Root>⇧</Kbd.Root>
    <Kbd.Root>⌥</Kbd.Root>
    <Kbd.Root>⌃</Kbd.Root>
  </Kbd.Group>
  <Kbd.Group>
    <Kbd.Root>Ctrl</Kbd.Root>
    <span>+</span>
    <Kbd.Root>B</Kbd.Root>
  </Kbd.Group>
</div>
```

## Installation

<InstallCommand name="kbd" />

## Usage

```svelte
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<Kbd.Root>B</Kbd.Root>
```

## Group

Use the `Kbd.Group` component to group keyboard keys together.

```svelte run
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<p class="text-sm text-muted-foreground">
  Use
  <Kbd.Group>
    <Kbd.Root>Ctrl + B</Kbd.Root>
    <Kbd.Root>Ctrl + K</Kbd.Root>
  </Kbd.Group>
  to open the command palette
</p>
```

## Button

Use the `Kbd.Root` component inside a `Button` component to display a keyboard key inside a button.

```svelte run
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="outline">Accept <Kbd.Root data-icon="inline-end">⏎</Kbd.Root></Button>
```

## Tooltip

You can use the `Kbd.Root` component inside a `Tooltip` component to display a tooltip with a keyboard key.

```svelte run
<script lang="ts">
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as Kbd from '#lib/components/ui/kbd/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Tooltip.Provider>
  <ButtonGroup.Root>
    <Tooltip.Root>
      <Tooltip.Trigger>
        {#snippet child({ props })}
          <Button variant="outline" {...props}>Save</Button>
        {/snippet}
      </Tooltip.Trigger>
      <Tooltip.Content>Save Changes <Kbd.Root>S</Kbd.Root></Tooltip.Content>
    </Tooltip.Root>
    <Tooltip.Root>
      <Tooltip.Trigger>
        {#snippet child({ props })}
          <Button variant="outline" {...props}>Print</Button>
        {/snippet}
      </Tooltip.Trigger>
      <Tooltip.Content>
        Print Document
        <Kbd.Group>
          <Kbd.Root>Ctrl</Kbd.Root>
          <Kbd.Root>P</Kbd.Root>
        </Kbd.Group>
      </Tooltip.Content>
    </Tooltip.Root>
  </ButtonGroup.Root>
</Tooltip.Provider>
```

## Input Group

You can use the `Kbd.Root` component inside an `InputGroup.Addon` component to display a keyboard key inside an input group.

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <Kbd.Root>⌘</Kbd.Root>
    <Kbd.Root>K</Kbd.Root>
  </InputGroup.Addon>
</InputGroup.Root>
```

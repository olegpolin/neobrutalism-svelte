---
title: Resizable
description: Accessible resizable panel groups and layouts with keyboard support.
doc: https://www.paneforge.com
api: https://www.paneforge.com/docs/components/pane-group
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal" class="max-w-sm rounded-lg border bg-card shadow-md">
  <Resizable.Pane defaultSize={50}>
    <div class="flex h-50 items-center justify-center p-6">
      <span class="font-bold">One</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle withHandle />
  <Resizable.Pane defaultSize={50}>
    <Resizable.PaneGroup direction="vertical">
      <Resizable.Pane defaultSize={25}>
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-bold">Two</span>
        </div>
      </Resizable.Pane>
      <Resizable.Handle withHandle />
      <Resizable.Pane defaultSize={75}>
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-bold">Three</span>
        </div>
      </Resizable.Pane>
    </Resizable.PaneGroup>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

## Installation

<InstallCommand name="resizable" />

## Usage

```svelte
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal">
  <Resizable.Pane>One</Resizable.Pane>
  <Resizable.Handle />
  <Resizable.Pane>Two</Resizable.Pane>
</Resizable.PaneGroup>
```

## About

The `Resizable` component is built on top of [PaneForge](https://github.com/svecosystem/paneforge) by [Huntabyte](https://github.com/huntabyte). Visit the [PaneForge documentation](https://paneforge.com) for all the available props.

## Vertical

Use `direction="vertical"` for vertical resizing.

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup
  direction="vertical"
  class="min-h-50 max-w-sm rounded-lg border bg-card shadow-md"
>
  <Resizable.Pane defaultSize={25}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-bold">Header</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle />
  <Resizable.Pane defaultSize={75}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-bold">Content</span>
    </div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

## Handle

Use the `withHandle` prop on `Resizable.Handle` to show a visible handle.

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup
  direction="horizontal"
  class="min-h-50 max-w-sm rounded-lg border bg-card shadow-md"
>
  <Resizable.Pane defaultSize={25}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-bold">Sidebar</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle withHandle />
  <Resizable.Pane defaultSize={75}>
    <div class="flex h-full items-center justify-center p-6">
      <span class="font-bold">Content</span>
    </div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

---
title: Sonner
description: An opinionated toast component for Svelte.
doc: https://svelte-sonner.vercel.app
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="outline"
  onclick={() =>
    toast('Event has been created', {
      description: 'Sunday, December 03, 2023 at 9:00 AM',
      action: {
        label: 'Undo',
        onClick: () => console.info('Undo'),
      },
    })
  }
>
  Show Toast
</Button>
```

## About

The Sonner component is provided by [svelte-sonner](https://svelte-sonner.vercel.app), which is a Svelte port of [Sonner](https://sonner.emilkowal.ski), originally created by [Emil Kowalski](https://twitter.com/emilkowalski_) for React.

## Installation

<InstallCommand name="sonner" />

Add the import and the `Toaster` component to your root layout:

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import { Toaster } from '#lib/components/ui/sonner/index.js';

  let { children } = $props();
</script>

<Toaster />

{@render children()}
```

The toasts follow the light or dark mode of [mode-watcher](https://github.com/svecosystem/mode-watcher). Pass a `theme` prop to the `Toaster` to fix the mode yourself.

## Usage

```svelte
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button onclick={() => toast('Hello world')}>Show toast</Button>
```

## Types

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap justify-center gap-4">
  <Button variant="outline" onclick={() => toast('Event has been created')}>Default</Button>
  <Button variant="outline" onclick={() => toast.success('Event has been created')}>Success</Button>
  <Button
    variant="outline"
    onclick={() => toast.info('Be at the area 10 minutes before the event time')}
  >
    Info
  </Button>
  <Button
    variant="outline"
    onclick={() => toast.warning('Event start time cannot be earlier than 8am')}
  >
    Warning
  </Button>
  <Button variant="outline" onclick={() => toast.error('Event has not been created')}>Error</Button>
  <Button
    variant="outline"
    onclick={() => {
      toast.promise<{ name: string }>(
        () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Event' }), 2000)),
        {
          loading: 'Loading...',
          success: (data) => `${data.name} has been created`,
          error: 'Error',
        },
      );
    }}
  >
    Promise
  </Button>
</div>
```

## Description

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  onclick={() =>
    toast('Event has been created', {
      description: 'Monday, January 3rd at 6:00pm',
    })
  }
  variant="outline"
>
  Show Toast
</Button>
```

## Position

Use the `position` prop to change the position of the toast.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';

  const positions = [
    { label: 'Top Left', value: 'top-left' },
    { label: 'Top Center', value: 'top-center' },
    { label: 'Top Right', value: 'top-right' },
    { label: 'Bottom Left', value: 'bottom-left' },
    { label: 'Bottom Center', value: 'bottom-center' },
    { label: 'Bottom Right', value: 'bottom-right' },
  ] as const;
</script>

<div class="flex flex-wrap justify-center gap-4">
  {#each positions as position (position.value)}
    <Button
      variant="outline"
      onclick={() => toast('Event has been created', { position: position.value })}
    >
      {position.label}
    </Button>
  {/each}
</div>
```

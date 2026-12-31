---
title: Dark Mode
description: Adding dark mode to your site.
---

## Install mode-watcher

```
npm install mode-watcher
```

## Add the ModeWatcher component

Add the import and the component to your root layout. It follows the system setting until the user picks a mode:

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import { ModeWatcher } from 'mode-watcher';

  let { children } = $props();
</script>

<ModeWatcher />
{@render children()}
```

## Add a mode toggle

```svelte
<script lang="ts">
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button onclick={toggleMode} variant="outline">Toggle mode</Button>
```

---
title: Button
description: Displays a button or a component that looks like a button.
api: https://bits-ui.com/docs/components/button#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center gap-4">
	<Button variant="outline">Button</Button>
	<Button variant="outline" size="icon" aria-label="Submit">
		<ArrowUpIcon />
	</Button>
</div>
```

## Installation

<InstallCommand name="button" />

## Usage

```svelte
<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="outline">Button</Button>
```

## Variant

Use the `variant` prop to change the style of the button.

```svelte run
<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap justify-center gap-4">
	<Button>Default</Button>
	<Button variant="outline">Outline</Button>
	<Button variant="secondary">Secondary</Button>
	<Button variant="ghost">Ghost</Button>
	<Button variant="destructive">Destructive</Button>
	<Button variant="link">Link</Button>
</div>
```

## Size

Use the `size` prop to change the size of the button.

```svelte run
<script lang="ts">
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-col items-start gap-8 sm:flex-row">
	<div class="flex items-start gap-4">
		<Button size="xs" variant="outline">Extra Small</Button>
		<Button size="icon-xs" aria-label="Submit" variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
	<div class="flex items-start gap-4">
		<Button size="sm" variant="outline">Small</Button>
		<Button size="icon-sm" aria-label="Submit" variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
	<div class="flex items-start gap-4">
		<Button variant="outline">Default</Button>
		<Button size="icon" aria-label="Submit" variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
	<div class="flex items-start gap-4">
		<Button variant="outline" size="lg">Large</Button>
		<Button size="icon-lg" aria-label="Submit" variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
</div>
```

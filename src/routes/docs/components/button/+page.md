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

## Cursor

Tailwind v4 [switched](https://tailwindcss.com/docs/upgrade-guide#buttons-use-the-default-cursor) from `cursor: pointer` to `cursor: default` for buttons. To keep the pointer, add this to your CSS file:

```css
@layer base {
  button:not(:disabled),
  [role='button']:not(:disabled) {
    cursor: pointer;
  }
}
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

## Icon

```svelte run
<script lang="ts">
  import CircleFadingArrowUpIcon from '@lucide/svelte/icons/circle-fading-arrow-up';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="outline" size="icon" aria-label="Submit">
  <CircleFadingArrowUpIcon />
</Button>
```

## With Icon

Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the icon for the correct spacing.

```svelte run
<script lang="ts">
  import GitBranchIcon from '@lucide/svelte/icons/git-branch';
  import GitForkIcon from '@lucide/svelte/icons/git-fork';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap justify-center gap-4">
  <Button variant="outline"><GitBranchIcon data-icon="inline-start" /> New Branch</Button>
  <Button variant="outline">
    Fork
    <GitForkIcon data-icon="inline-end" />
  </Button>
</div>
```

## Rounded

Use the `rounded-full` class to make the button rounded.

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex gap-4">
  <Button class="rounded-full">Get Started</Button>
  <Button variant="outline" size="icon" aria-label="Submit" class="rounded-full">
    <ArrowUpIcon />
  </Button>
</div>
```

## Spinner

Render a `Spinner` component inside the button to show a loading state. Add the `data-icon` attribute to the spinner as well.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex flex-wrap justify-center gap-4">
  <Button variant="outline" disabled>
    <Spinner data-icon="inline-start" />
    Generating
  </Button>
  <Button variant="secondary" disabled>
    Downloading
    <Spinner data-icon="inline-end" />
  </Button>
</div>
```

## Button Group

To create a button group, use the `ButtonGroup` component. See the [Button Group](/docs/components/button-group) page for more details.

```svelte run
<script lang="ts">
  import Minus from '@lucide/svelte/icons/minus';
  import Plus from '@lucide/svelte/icons/plus';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root aria-label="Media controls">
  <Button variant="outline" size="icon" aria-label="Add">
    <Plus />
  </Button>
  <Button variant="outline" size="icon" aria-label="Remove">
    <Minus />
  </Button>
</ButtonGroup.Root>
```

## As Link

Pass an `href` prop to `Button` to render it as an `<a>` element that looks like a button. You can also use the `buttonVariants` helper to make any other element look like a button.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button href="/docs/components/button" variant="secondary" size="sm">Login</Button>
```

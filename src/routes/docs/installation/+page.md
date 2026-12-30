---
title: Installation
description: How to set up your project and add components.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

## Create a project

The components need Svelte 5.56 or later. Create a SvelteKit project with Tailwind CSS. The default answers work for every prompt:

```
npx sv create my-app --add tailwindcss
cd my-app
```

## Initialize shadcn-svelte

If your project already uses shadcn-svelte, skip this step. Otherwise, run `init` with the preset these components use, and accept the defaults:

```
npx shadcn-svelte@latest init --preset b0
```

## Add the theme

The theme adds the colors, borders, shadows and fonts to your global stylesheet. The components need it to look right.

On Windows, make sure your stylesheet uses LF line endings first. With CRLF, the CLI writes invalid CSS.

<InstallCommand name="theme" />

Every color on the [themes page](/themes) can be added on top of it in the same way.

## Add components

Add components using their registry URL. For example, to add the button:

<InstallCommand name="button" />

The command for each component is on its docs page. The npm packages and other components it needs are installed too. If you already have a component with that name, the CLI asks before replacing it.

You can then import it like this:

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button>Click me</Button>
```

If your project uses `$lib` instead of `#lib`, change the imports in the examples. The CLI already does this for the components.

## Add everything

You can also add the theme and all components at once. This sets the colors back to yellow, so add another color afterwards:

<InstallCommand name="all" />

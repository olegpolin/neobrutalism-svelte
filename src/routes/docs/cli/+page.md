---
title: CLI
description: Use the shadcn-svelte CLI to add components to your project.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

## init

Set up a project. This installs dependencies, adds the `cn` util and creates the CSS variables.:

```
npx shadcn-svelte@latest init --preset b0
```

## add

Add a component from a registry URL:

<InstallCommand name="button" />

If the project already has a component with that name, the CLI asks before replacing it. Add `--overwrite` to replace it without asking.

See the [shadcn-svelte CLI docs](https://www.shadcn-svelte.com/docs/cli) for all commands and options.

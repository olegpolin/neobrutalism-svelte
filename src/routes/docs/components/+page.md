---
title: Components
description: All the components in this registry.
---

<script>
  import { Button } from '#lib/components/ui/button/index.js';
  import { components } from '#lib/navigation.js';
</script>

<div class="not-typeset grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {#each components as { title, href } (href)}
    <Button {href} variant="outline" size="lg" class="justify-start">{title}</Button>
  {/each}
</div>

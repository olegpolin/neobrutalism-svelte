---
title: Components
description: All the components in this registry.
---

<script>
  import { components } from '#lib/navigation.js';
</script>

<div class="not-typeset grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-x-16 lg:gap-y-6 xl:gap-x-20">
  {#each components as { title, href } (href)}
    <a {href} class="text-lg font-medium underline-offset-4 md:text-base hover:underline">{title}</a>
  {/each}
</div>

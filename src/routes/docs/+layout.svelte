<script lang="ts">
  import { page } from '$app/state';
  import { docsNav } from '#lib/navigation.js';
  import { Toaster } from '#lib/components/ui/sonner/index.js';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<Toaster />

<div class="flex flex-1 items-start">
  <nav
    aria-label="Docs"
    class="sticky top-16 hidden h-[calc(100svh-4rem)] w-64 shrink-0 [scrollbar-width:thin] overflow-y-auto border-r bg-card p-4 text-sm lg:block"
  >
    {#each docsNav as group (group.title)}
      <p class="px-3 pt-4 pb-2 font-bold first:pt-0">{group.title}</p>
      {#each group.items as { title, href } (href)}
        {const current = $derived(href === page.url.pathname)}
        <a
          {href}
          aria-current={current ? 'page' : undefined}
          {@attach current && ((link) => link.scrollIntoView({ block: 'nearest' }))}
          class="flex h-8 scroll-my-20 items-center rounded-lg border border-transparent px-3 hover:bg-muted aria-[current]:border-border aria-[current]:bg-primary aria-[current]:text-primary-foreground"
        >
          {title}
        </a>
      {/each}
    {/each}
  </nav>
  <div class="min-w-0 flex-1">{@render children()}</div>
</div>

<script lang="ts">
  import type { Component } from 'svelte';
  import ChartCode from '#lib/components/chart-code.svelte';
  import Seo from '#lib/components/seo.svelte';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const components = import.meta.glob<Component>('/src/lib/components/charts/*.svelte', {
    eager: true,
    import: 'default',
  });
  const sources = import.meta.glob<string>('/src/lib/components/charts/*.svelte', {
    eager: true,
    import: 'default',
    query: '?raw',
  });

  // The first chart, chart-area-interactive, is as wide as the page.
  const charts = Object.entries(components).map(([path, Chart]) => ({
    name: path.slice(path.lastIndexOf('/') + 1, -'.svelte'.length),
    code: sources[path],
    Chart,
  }));

  const description = 'Charts for your data. Copy one or add it to your project, then edit it.';
</script>

<Seo title="Charts" {description} />

<header class="border-b-4 paper py-12 md:py-16">
  <div class="mx-auto flex max-w-7xl flex-col gap-2 px-4 md:px-6">
    <h1 class="text-4xl font-bold tracking-tight md:text-5xl">Charts</h1>
    <p class="max-w-xl text-lg">{description}</p>
  </div>
</header>

<div
  class="mx-auto grid w-full max-w-7xl gap-x-6 gap-y-10 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-3"
>
  {#each charts as { name, code, Chart } (name)}
    <section id={name} aria-label={name} class="flex min-w-0 flex-col gap-3 first:col-span-full">
      <div class="flex flex-1 flex-col *:flex-1">
        <Chart />
      </div>
      <div class="flex items-center gap-2">
        <span class="flex-1 truncate font-mono text-xs text-muted-foreground">{name}</span>
        <CodeBlock.CopyButton value={code} />
        <ChartCode {name} {code} />
      </div>
    </section>
  {/each}
</div>

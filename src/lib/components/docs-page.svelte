<script lang="ts" module>
  export { default as pre } from './code-block.svelte';
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { PluginData } from 'mdsvex';
  import { page } from '$app/state';
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import CodeIcon from '@lucide/svelte/icons/code';
  import DocsToc from '#lib/components/docs-toc.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { siteConfig } from '#lib/config.js';
  import { docsNav } from '#lib/navigation.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  // Wraps every markdown page. The frontmatter is passed as props.
  let {
    title,
    description,
    doc,
    api,
    plugin_data,
    children,
  }: {
    title: string;
    description: string;
    doc?: string;
    api?: string;
    plugin_data?: PluginData;
    children: Snippet;
  } = $props();

  const sources = import.meta.glob('/src/lib/components/ui/*/index.ts');
  const pages = docsNav.flatMap((group) => group.items);
  const index = $derived(pages.findIndex(({ href }) => href === page.url.pathname));
  const previous = $derived(pages[index - 1]);
  const next = $derived(pages[index + 1]);
  const component = $derived(page.url.pathname.split('/')[3]);
  const hasSource = $derived(`/src/lib/components/ui/${component}/index.ts` in sources);
  const headings = $derived(plugin_data?.toc?.headings ?? []);
</script>

<Seo {title} {description} />

<div class="flex">
  <article class="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-6 px-4 py-8 md:px-8 lg:py-12">
    <header class="flex flex-col gap-2">
      <h1 class="text-4xl font-bold tracking-tight">{title}</h1>
      <p class="text-lg text-balance text-muted-foreground">
        {description}
      </p>
      {#if doc || api || hasSource}
        <div class="flex flex-wrap gap-2 pt-4">
          {#if doc}
            <Badge href={doc} target="_blank" rel="noreferrer" variant="outline">
              Docs <ArrowUpRightIcon data-icon="inline-end" />
            </Badge>
          {/if}
          {#if api}
            <Badge href={api} target="_blank" rel="noreferrer" variant="outline">
              API Reference <ArrowUpRightIcon data-icon="inline-end" />
            </Badge>
          {/if}
          {#if hasSource}
            <Badge
              href="{siteConfig.github}/tree/main/src/lib/components/ui/{component}"
              target="_blank"
              rel="noreferrer"
              variant="outline"
            >
              Component Source <CodeIcon data-icon="inline-end" />
            </Badge>
          {/if}
        </div>
      {/if}
    </header>
    <div class="typeset *:first:mt-0">
      {@render children()}
    </div>
    <footer class="flex flex-wrap justify-between gap-4 py-6">
      {#if previous}
        <Button variant="outline" href={previous.href}>
          <ArrowLeftIcon data-icon="inline-start" />
          {previous.title}
        </Button>
      {/if}
      {#if next}
        <Button variant="outline" href={next.href} class="ml-auto">
          {next.title}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      {/if}
    </footer>
  </article>
  <aside
    class="sticky top-16 hidden h-[calc(100svh-4rem)] w-64 [scrollbar-width:thin] overflow-y-auto pt-12 xl:block"
  >
    {#if headings.length}
      <DocsToc {headings} />
    {/if}
  </aside>
</div>

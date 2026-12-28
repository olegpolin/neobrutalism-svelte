<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import { blocks } from '#lib/blocks.js';
  import InstallCommand from '#lib/components/install-command.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.js';

  const description = 'Whole pages built from the components. Add one to your project and edit it.';
</script>

<Seo title="Blocks" {description} />

<header class="border-b-4 paper py-12 md:py-16">
  <div class="mx-auto flex max-w-7xl flex-col gap-2 px-4 md:px-6">
    <h1 class="text-4xl font-bold tracking-tight md:text-5xl">Blocks</h1>
    <p class="max-w-xl text-lg">{description}</p>
  </div>
</header>

<div class="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-12 md:px-6">
  {#each blocks as { name, title, description } (name)}
    <section id={name} class="flex flex-col gap-4">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold">{title}</h2>
          <p class="text-muted-foreground">{description}</p>
        </div>
        <Button variant="outline" size="sm" href="/view/{name}" target="_blank">
          Open <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </div>
      <iframe
        src="/view/{name}"
        {title}
        loading="lazy"
        class="h-180 w-full rounded-lg border bg-background shadow-lg"
      ></iframe>
      <InstallCommand {name} />
    </section>
  {/each}
</div>

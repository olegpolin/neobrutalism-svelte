<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import Cards from '#lib/components/cards/cards.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const title = 'Neobrutalism Design System';
  const description =
    'A set of beautifully designed components that you can customize, extend, and build on. Start here then make it your own. Open Source. Open Code.';
</script>

<Seo {title} {description} />

<section
  class="flex animate-in flex-col items-center gap-3 px-6 py-10 text-center duration-300 fade-in slide-in-from-bottom-4 md:pt-16 md:pb-8 lg:pt-20 lg:pb-12 xl:gap-4"
>
  <Badge variant="outline" href="https://www.shadcn-svelte.com" target="_blank" rel="noreferrer">
    <span class="size-2.5 rounded-full border bg-[#ff3e00]"></span>
    Based on shadcn-svelte
    <ArrowRightIcon data-icon="inline-end" />
  </Badge>
  <h1
    class="max-w-4xl text-4xl leading-[1.1] font-extrabold tracking-tight text-balance md:text-5xl xl:text-6xl"
  >
    {title}
  </h1>
  <p class="max-w-3xl text-base text-balance sm:text-lg">{description}</p>
  <div class="flex flex-wrap justify-center gap-3 pt-2">
    <Button href="/docs/installation">Get Started</Button>
    <Button variant="outline" href="/docs/components">View Components</Button>
  </div>
</section>

<div class="mx-auto w-full max-w-480 md:px-6">
  <Cards />
</div>

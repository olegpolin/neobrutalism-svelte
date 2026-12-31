<script lang="ts">
  import { page } from '$app/state';
  import { siteConfig } from '#lib/config.js';

  let { title, description }: { title: string; description: string } = $props();

  const url = $derived(siteConfig.url + page.url.pathname);
</script>

<svelte:head>
  <title>{title} - {siteConfig.name}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="{siteConfig.url}/showcase.png" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

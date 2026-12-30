<script lang="ts">
  import './layout.css';
  import './themes.css';
  import { page } from '$app/state';
  import { ModeWatcher } from 'mode-watcher';
  import favicon from '#lib/assets/favicon.svg';
  import SiteFooter from '#lib/components/site-footer.svelte';
  import SiteHeader from '#lib/components/site-header.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher defaultMode="light" defaultTheme="yellow" />

{#if page.route.id?.startsWith('/view') && !page.error}
  {@render children()}
{:else}
  <div class="flex min-h-svh flex-col">
    <SiteHeader />
    <main class="flex flex-1 flex-col">
      {@render children()}
    </main>
    {#if !page.route.id?.startsWith('/docs')}
      <SiteFooter />
    {/if}
  </div>
{/if}

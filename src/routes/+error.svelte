<script lang="ts">
  import { page } from '$app/state';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
  <title>{page.status} - {page.error?.message}</title>
</svelte:head>

<div class="flex flex-1 flex-col items-center justify-center gap-6">
  <h1 class="text-4xl font-medium tracking-tight">{page.status} - {page.error?.message}</h1>
  <Button href="/">Go Home</Button>
</div>

<script lang="ts">
  import Seo from '#lib/components/seo.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<Seo title={data.title} description={data.description} />

<data.Block />

<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import CopyButton from '#lib/components/copy-button.svelte';
  import { Button } from '#lib/components/ui/button/index.js';

  // Replaces every markdown code block. A block marked `run` also passes itself as `module`.
  let {
    code,
    title,
    module,
    children,
  }: { code: string; title?: string; module?: { default: Component }; children: Snippet } =
    $props();

  const Demo = $derived(module?.default);
  let expanded = $state(false);
</script>

<figure
  data-slot={Demo ? 'component-preview' : 'code-block'}
  class={['mt-6 overflow-hidden rounded-lg border bg-card', Demo && 'mb-12 shadow-md']}
>
  {#if Demo}
    <div class="flex min-h-72 items-center justify-center border-b bg-background paper p-6 sm:p-10">
      <Demo />
    </div>
  {:else if title}
    <figcaption class="border-b px-4 py-2.5 font-mono text-sm">{title}</figcaption>
  {/if}
  {#if !Demo || expanded}
    <div class={['relative', Demo && 'border-b']}>
      {@render children()}
      <CopyButton text={code} />
    </div>
  {/if}
  {#if Demo}
    <div class="flex justify-center p-3">
      <Button
        variant="outline"
        size="sm"
        aria-expanded={expanded}
        onclick={() => (expanded = !expanded)}
      >
        {expanded ? 'Hide' : 'View'} code
      </Button>
    </div>
  {/if}
</figure>

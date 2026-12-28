<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    children?: Snippet;
  } = $props();

  const hasContent = $derived(!!children);
</script>

<div
  bind:this={ref}
  data-slot="field-separator"
  data-content={hasContent}
  class={cn('relative h-5 text-sm', className)}
  {...restProps}
>
  <Separator class="absolute inset-0 top-1/2" />
  {#if children}
    <span
      class="relative mx-auto block w-fit rounded-sm border border-foreground bg-card px-2 text-xs"
      data-slot="field-separator-content"
    >
      {@render children()}
    </span>
  {/if}
</div>

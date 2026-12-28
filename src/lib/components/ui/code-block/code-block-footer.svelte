<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="code-block-footer"
  class={cn(
    'flex min-w-0 shrink-0 items-center gap-2 border-t px-3 py-2 text-muted-foreground group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-1.5 group-data-[variant=destructive]/code-block:border-destructive',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

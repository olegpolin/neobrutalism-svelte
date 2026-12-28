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
  data-slot="empty-description"
  class={cn(
    'text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:decoration-2 [&>a]:underline-offset-4 [&>a]:hover:bg-primary [&>a]:hover:text-primary-foreground',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

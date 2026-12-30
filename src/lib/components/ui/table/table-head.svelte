<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLThAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLThAttributes> = $props();
</script>

<th
  bind:this={ref}
  data-slot="table-head"
  class={cn(
    'h-11 bg-primary px-3 text-left align-middle font-bold whitespace-nowrap text-primary-foreground [--ring:var(--primary-foreground)] [&:has([role=checkbox])]:pr-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</th>

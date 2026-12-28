<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="avatar-badge"
  class={cn(
    'absolute -right-1 -bottom-1 z-10 inline-flex items-center justify-center rounded-full border bg-primary text-primary-foreground select-none [&>svg]:stroke-3',
    'group-data-[size=sm]/avatar:size-3 group-data-[size=sm]/avatar:[&>svg]:hidden',
    'group-data-[size=default]/avatar:size-4 group-data-[size=default]/avatar:[&>svg]:size-2.5',
    'group-data-[size=lg]/avatar:size-5 group-data-[size=lg]/avatar:[&>svg]:size-3',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>

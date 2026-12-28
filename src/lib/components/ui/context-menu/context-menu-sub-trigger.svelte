<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: WithoutChild<ContextMenuPrimitive.SubTriggerProps> & {
    inset?: boolean;
  } = $props();
</script>

<ContextMenuPrimitive.SubTrigger
  bind:ref
  data-slot="context-menu-sub-trigger"
  data-inset={inset}
  class={cn(
    "relative flex cursor-default items-center gap-1.5 rounded-sm border border-transparent px-2 py-1 text-sm outline-none select-none data-highlighted:border-border data-highlighted:bg-accent data-highlighted:text-accent-foreground data-highlighted:[--muted-foreground:currentColor] data-inset:pl-7.5 data-open:border-border data-open:bg-accent data-open:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
  <ChevronRightIcon class="ms-auto rtl:rotate-180" />
</ContextMenuPrimitive.SubTrigger>

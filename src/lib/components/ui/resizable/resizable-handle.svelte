<script lang="ts">
  import * as ResizablePrimitive from 'paneforge';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    withHandle = false,
    ...restProps
  }: WithoutChildrenOrChild<ResizablePrimitive.PaneResizerProps> & {
    withHandle?: boolean;
  } = $props();
</script>

<ResizablePrimitive.PaneResizer
  bind:ref
  data-slot="resizable-handle"
  class={cn(
    'relative flex w-0.5 items-center justify-center bg-foreground after:absolute after:inset-y-0 after:left-1/2 after:w-6 after:-translate-x-1/2 data-[direction=vertical]:h-0.5 data-[direction=vertical]:w-full data-[direction=vertical]:after:inset-x-0 data-[direction=vertical]:after:inset-y-auto data-[direction=vertical]:after:h-6 data-[direction=vertical]:after:w-full data-[direction=vertical]:after:translate-x-0 [&[data-direction=vertical]>div]:rotate-90',
    className,
  )}
  {...restProps}
>
  {#if withHandle}
    <div class="z-10 h-8 w-3 shrink-0 rounded-sm border bg-primary"></div>
  {/if}
</ResizablePrimitive.PaneResizer>

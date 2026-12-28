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
  data-slot="alert-description"
  class={cn(
    'text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a]:hover:bg-primary [&_a]:hover:text-primary-foreground [&_p:not(:last-child)]:mb-4',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

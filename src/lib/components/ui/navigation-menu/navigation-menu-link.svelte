<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.LinkProps = $props();
</script>

<NavigationMenuPrimitive.Link
  bind:ref
  data-slot="navigation-menu-link"
  class={cn(
    "flex items-center gap-2 rounded-sm border border-transparent p-2 text-sm hover:bg-muted focus-visible:-outline-offset-3 data-active:border-border data-active:bg-primary data-active:text-primary-foreground data-active:outline-current data-active:[--muted-foreground:currentColor] data-active:hover:bg-primary [&_svg:not([class*='size-'])]:size-4",
    className,
  )}
  {...restProps}
/>

<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.ViewportProps = $props();
</script>

<div class="absolute start-0 top-full isolate z-50 flex justify-center">
  <NavigationMenuPrimitive.Viewport
    bind:ref
    data-slot="navigation-menu-viewport"
    class={cn(
      'relative mt-2 h-[calc(var(--bits-navigation-menu-viewport-height)_+_0.75rem)] w-full overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-md duration-100 md:w-[calc(var(--bits-navigation-menu-viewport-width)_+_0.75rem)] data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-top-2 data-closed:animate-out data-closed:fade-out-0',
      className,
    )}
    {...restProps}
  />
</div>

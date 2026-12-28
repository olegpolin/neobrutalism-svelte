<script lang="ts" module>
  import { tv } from 'tailwind-variants';
  import { cn } from '#lib/utils.js';

  export const navigationMenuTriggerStyle = tv({
    base: 'group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center gap-1 rounded-lg border border-transparent px-3 text-sm font-medium hover:bg-muted disabled:pointer-events-none disabled:opacity-50 data-open:border-border data-open:bg-primary data-open:hover:bg-primary data-open:text-primary-foreground',
  });
</script>

<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: NavigationMenuPrimitive.TriggerProps = $props();
</script>

<NavigationMenuPrimitive.Trigger
  bind:ref
  data-slot="navigation-menu-trigger"
  class={cn(navigationMenuTriggerStyle(), className)}
  {...restProps}
>
  {@render children?.()}
  <ChevronDownIcon
    class="size-4 transition-transform duration-100 group-data-open/navigation-menu-trigger:rotate-180"
    aria-hidden="true"
  />
</NavigationMenuPrimitive.Trigger>

<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: MenubarPrimitive.TriggerProps = $props();
</script>

<MenubarPrimitive.Trigger
  bind:ref
  data-slot="menubar-trigger"
  class={cn(
    'flex h-full items-center rounded-sm border border-transparent px-2.5 text-sm select-none hover:bg-muted aria-expanded:border-border aria-expanded:bg-accent aria-expanded:text-accent-foreground',
    className,
  )}
  {...restProps}
/>

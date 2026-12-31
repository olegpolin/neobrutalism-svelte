<script lang="ts">
  import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
  import { type ToggleVariants, toggleVariants } from '#lib/components/ui/toggle/index.js';
  import { cn } from '#lib/utils.js';
  import { getToggleGroupCtx } from './toggle-group.svelte';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    size,
    variant,
    ...restProps
  }: ToggleGroupPrimitive.ItemProps & ToggleVariants = $props();

  const ctx = getToggleGroupCtx();
</script>

<ToggleGroupPrimitive.Item
  bind:ref
  data-slot="toggle-group-item"
  data-variant={ctx.variant || variant}
  data-size={ctx.size || size}
  data-spacing={ctx.spacing}
  class={cn(
    'shrink-0 focus-visible:z-10 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=default]:not-first:-ms-0.5 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=default]:not-first:-mt-0.5 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:rounded-s-none group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:border-s-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:not-last:rounded-e-none group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:rounded-t-none group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:border-t-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:not-last:rounded-b-none',
    toggleVariants({
      variant: ctx.variant || variant,
      size: ctx.size || size,
    }),
    className,
  )}
  {value}
  {...restProps}
/>

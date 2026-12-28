<script lang="ts">
  import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'ghost',
    size = 'icon-xs',
    ...restProps
  }: ButtonProps = $props();
</script>

<Button
  bind:ref
  data-slot="attachment-action"
  {variant}
  {size}
  class={cn(
    'group-data-[orientation=vertical]/attachment:border-border group-data-[orientation=vertical]/attachment:not-hover:bg-card',
    className,
  )}
  {...restProps}
/>

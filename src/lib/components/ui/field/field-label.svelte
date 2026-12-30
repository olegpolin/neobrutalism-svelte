<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import { cn } from '#lib/utils.js';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: ComponentProps<typeof Label> = $props();
</script>

<Label
  bind:ref
  data-slot="field-label"
  class={cn(
    'group/field-label peer/field-label w-fit leading-snug group-data-[disabled=true]/field:opacity-50 *:data-[slot=field]:p-3',
    'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:bg-card has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[aria-invalid=true]]:hover:bg-muted has-[>[data-slot=field]]:not-has-aria-invalid:has-data-checked:bg-secondary! has-data-checked:**:data-[slot=field-description]:text-secondary-foreground',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</Label>

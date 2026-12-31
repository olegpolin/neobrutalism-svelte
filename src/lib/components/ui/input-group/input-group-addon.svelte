<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';
  export const inputGroupAddonVariants = tv({
    base: "flex cursor-text items-center justify-center gap-2 py-1.5 text-sm text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>svg:not([class*='size-'])]:size-4",
    variants: {
      align: {
        'inline-start': 'order-first ps-3 has-[>button]:-ms-2 has-[>kbd]:-ms-1.5',
        'inline-end': 'order-last pe-3 has-[>button]:-me-2 has-[>kbd]:-me-1.5',
        'block-start': 'order-first w-full justify-start px-3 pt-2.5 [.border-b]:pb-2.5',
        'block-end': 'order-last w-full justify-start px-3 pb-2.5 [.border-t]:pt-2.5',
      },
    },
    defaultVariants: {
      align: 'inline-start',
    },
  });

  export type InputGroupAddonAlign = VariantProps<typeof inputGroupAddonVariants>['align'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    align = 'inline-start',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    align?: InputGroupAddonAlign;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="input-group-addon"
  data-align={align}
  class={cn(inputGroupAddonVariants({ align }), className)}
  onclick={(e) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    e.currentTarget.parentElement?.querySelector<HTMLElement>('input, textarea')?.focus();
  }}
  {...restProps}
>
  {@render children?.()}
</div>

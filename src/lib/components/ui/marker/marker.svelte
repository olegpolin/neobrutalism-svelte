<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const markerVariants = tv({
    base: "group/marker relative flex min-h-6 w-full items-center gap-2 text-left text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:decoration-2 [a]:underline-offset-4 [a]:hover:text-foreground",
    variants: {
      variant: {
        default: '',
        separator:
          'before:mr-1 before:h-0.5 before:min-w-0 before:flex-1 before:bg-current after:ml-1 after:h-0.5 after:min-w-0 after:flex-1 after:bg-current',
        border: 'border-b border-current pb-2',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type MarkerVariant = VariantProps<typeof markerVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    child,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: MarkerVariant;
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const mergedProps = $derived({
    class: cn(markerVariants({ variant }), className),
    'data-slot': 'marker',
    'data-variant': variant,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <div bind:this={ref} {...mergedProps}>
    {@render mergedProps.children?.()}
  </div>
{/if}

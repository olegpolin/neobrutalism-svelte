<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const badgeVariants = tv({
    base: 'group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-lg border px-2 text-xs font-medium whitespace-nowrap has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3!',
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground [a]:hover:bg-secondary [a]:hover:text-secondary-foreground',
        secondary:
          'bg-secondary text-secondary-foreground [a]:hover:bg-primary [a]:hover:text-primary-foreground',
        destructive: 'bg-destructive text-card [a]:hover:bg-foreground',
        outline:
          'bg-card text-card-foreground [a]:hover:bg-primary [a]:hover:text-primary-foreground',
        ghost: 'border-transparent hover:border-border hover:bg-muted',
        link: 'border-transparent underline decoration-2 underline-offset-4 hover:bg-primary hover:text-primary-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAnchorAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    href,
    class: className,
    variant = 'default',
    children,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    variant?: BadgeVariant;
  } = $props();
</script>

<svelte:element
  this={href ? 'a' : 'span'}
  bind:this={ref}
  data-slot="badge"
  {href}
  class={cn(badgeVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</svelte:element>

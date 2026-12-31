<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const bubbleVariants = tv({
    base: 'group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full',
    variants: {
      variant: {
        default:
          '*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-secondary [&>[data-slot=bubble-content]:is(button,a):hover]:text-secondary-foreground',
        secondary:
          '*:data-[slot=bubble-content]:bg-card *:data-[slot=bubble-content]:text-card-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted',
        muted:
          '*:data-[slot=bubble-content]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:bg-card',
        tinted:
          '*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary [&>[data-slot=bubble-content]:is(button,a):hover]:text-primary-foreground',
        outline:
          '*:data-[slot=bubble-content]:bg-background [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted',
        ghost:
          '*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:border-0 *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted',
        destructive:
          '*:data-[slot=bubble-content]:bg-destructive *:data-[slot=bubble-content]:text-card [&>[data-slot=bubble-content]:is(button,a):hover]:bg-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type BubbleVariant = VariantProps<typeof bubbleVariants>['variant'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    align = 'start',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: BubbleVariant;
    align?: 'start' | 'end';
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="bubble"
  data-variant={variant}
  data-align={align}
  class={cn(bubbleVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

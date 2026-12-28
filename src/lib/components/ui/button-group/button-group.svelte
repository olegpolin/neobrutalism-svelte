<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const buttonGroupVariants = tv({
    base: 'group/button-group flex w-fit items-stretch rounded-lg shadow-md *:focus-visible:z-10 *:has-focus-visible:z-10 has-[>[data-slot=button-group]]:gap-4 has-[>[data-slot=button-group]]:shadow-none *:aria-invalid:z-10 *:data-[slot=button-group]:m-0! *:data-[slot=button-group]:rounded-lg! [&>:is(a,button)]:relative [&>:is(a,button)]:translate-none! [&>:is(a,button)]:shadow-none! [&>:is(a,button)]:hover:before:absolute [&>:is(a,button)]:hover:before:inset-0 [&>:is(a,button)]:hover:before:bg-current/10 [&>:is(a,button)]:active:before:bg-current/20 [&>input]:flex-1',
    variants: {
      orientation: {
        horizontal:
          '[&>*:not(:first-child)]:-ms-0.5 [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-lg!',
        vertical:
          'flex-col [&>*:not(:first-child)]:-mt-0.5 [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg!',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  });

  export type ButtonGroupOrientation = VariantProps<typeof buttonGroupVariants>['orientation'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    orientation = 'horizontal',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    orientation?: ButtonGroupOrientation;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="button-group"
  data-orientation={orientation}
  class={cn(buttonGroupVariants({ orientation }), className)}
  {...restProps}
>
  {@render children?.()}
</div>

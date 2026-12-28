<script lang="ts">
  import { Accordion as AccordionPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import ChevronUpIcon from '@lucide/svelte/icons/chevron-up';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    level = 3,
    children,
    ...restProps
  }: WithoutChild<AccordionPrimitive.TriggerProps> & {
    level?: AccordionPrimitive.HeaderProps['level'];
  } = $props();
</script>

<AccordionPrimitive.Header {level} class="flex">
  <AccordionPrimitive.Trigger
    data-slot="accordion-trigger"
    bind:ref
    class={cn(
      'group/accordion-trigger flex flex-1 items-start justify-between gap-4 px-4 py-3 text-left text-base font-bold hover:bg-muted focus-visible:-outline-offset-3 disabled:pointer-events-none disabled:opacity-50 aria-expanded:bg-primary aria-expanded:text-primary-foreground aria-expanded:outline-current',
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
    <ChevronDownIcon
      data-slot="accordion-trigger-icon"
      class="mt-0.5 size-5 shrink-0 group-aria-expanded/accordion-trigger:hidden"
    />
    <ChevronUpIcon
      data-slot="accordion-trigger-icon"
      class="mt-0.5 hidden size-5 shrink-0 group-aria-expanded/accordion-trigger:inline"
    />
  </AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>

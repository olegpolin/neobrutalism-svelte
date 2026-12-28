<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.DayProps = $props();
</script>

<RangeCalendarPrimitive.Day
  bind:ref
  class={cn(
    'flex size-(--cell-size) flex-col items-center justify-center gap-1 rounded-(--cell-radius) border border-transparent p-0 leading-none font-medium whitespace-nowrap select-none',
    'not-data-selected:hover:bg-muted not-data-selected:data-highlighted:bg-muted not-data-selected:data-today:border-foreground',
    // The range is one bar: filled ends and a tinted middle with lines above and below
    'data-range-middle:rounded-none data-range-middle:border-x-0 data-range-middle:bg-secondary data-range-middle:text-secondary-foreground data-selected:border-border',
    'data-range-start:bg-primary data-range-start:text-primary-foreground not-data-range-end:data-range-start:rounded-e-none',
    'data-range-end:bg-primary data-range-end:text-primary-foreground not-data-range-start:data-range-end:rounded-s-none',
    // Outside months, disabled and unavailable
    'not-data-selected:data-outside-month:text-muted-foreground data-unavailable:line-through data-disabled:pointer-events-none data-disabled:opacity-50',
    // Inner spans
    '[&>span]:text-xs [&>span]:opacity-90',
    className,
  )}
  {...restProps}
/>

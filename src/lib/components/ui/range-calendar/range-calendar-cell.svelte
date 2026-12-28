<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.CellProps = $props();
</script>

<RangeCalendarPrimitive.Cell
  bind:ref
  class={cn(
    'relative size-(--cell-size) p-0 text-center text-sm focus-within:z-20',
    // Close the bar at both ends of a week
    'first:*:data-selected:rounded-s-(--cell-radius) first:*:data-selected:border-s last:*:data-selected:rounded-e-(--cell-radius) last:*:data-selected:border-e',
    className,
  )}
  {...restProps}
/>

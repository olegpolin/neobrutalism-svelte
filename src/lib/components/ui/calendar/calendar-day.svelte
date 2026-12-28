<script lang="ts">
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.DayProps = $props();
</script>

<CalendarPrimitive.Day
  bind:ref
  class={cn(
    'flex size-(--cell-size) flex-col items-center justify-center gap-1 rounded-(--cell-radius) border border-transparent p-0 leading-none font-medium whitespace-nowrap select-none',
    'not-data-selected:hover:bg-muted not-data-selected:data-today:border-foreground',
    'data-selected:border-border data-selected:bg-primary data-selected:text-primary-foreground',
    // Outside months, disabled and unavailable
    'not-data-selected:data-outside-month:text-muted-foreground data-unavailable:line-through data-disabled:pointer-events-none data-disabled:opacity-50',
    // Inner spans
    '[&>span]:text-xs [&>span]:opacity-90',
    className,
  )}
  {...restProps}
/>

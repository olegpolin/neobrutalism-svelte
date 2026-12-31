<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    onchange,
    ...restProps
  }: WithoutChildrenOrChild<RangeCalendarPrimitive.MonthSelectProps> = $props();
</script>

<span
  class={cn(
    'relative flex h-8 items-center rounded-lg border border-input bg-card outline-offset-2 outline-ring has-focus-visible:outline-3 has-disabled:opacity-50',
    className,
  )}
>
  <RangeCalendarPrimitive.MonthSelect
    bind:ref
    class="absolute inset-0 bg-popover text-popover-foreground opacity-0"
    {...restProps}
  >
    {#snippet child({ props, monthItems, selectedMonthItem })}
      <select {...props} {value} {onchange}>
        {#each monthItems as monthItem (monthItem.value)}
          <option
            value={monthItem.value}
            selected={
              value !== undefined
                ? monthItem.value === value
                : monthItem.value === selectedMonthItem?.value
            }
          >
            {monthItem.label}
          </option>
        {/each}
      </select>
      <span
        class="flex items-center gap-1 ps-2 pe-1.5 text-sm font-medium select-none"
        aria-hidden="true"
      >
        {monthItems.find((item) => item.value === value)?.label || selectedMonthItem?.label}
        <ChevronDownIcon class="size-4" />
      </span>
    {/snippet}
  </RangeCalendarPrimitive.MonthSelect>
</span>

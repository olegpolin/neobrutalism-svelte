<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    ...restProps
  }: WithoutChildrenOrChild<RangeCalendarPrimitive.YearSelectProps> = $props();
</script>

<span
  class={cn(
    'relative flex h-8 items-center rounded-lg border border-input bg-card outline-offset-2 outline-ring has-focus-visible:outline-3 has-disabled:opacity-50',
    className,
  )}
>
  <RangeCalendarPrimitive.YearSelect
    bind:ref
    class="absolute inset-0 bg-popover text-popover-foreground opacity-0"
    {...restProps}
  >
    {#snippet child({ props, yearItems, selectedYearItem })}
      <select {...props} {value}>
        {#each yearItems as yearItem (yearItem.value)}
          <option
            value={yearItem.value}
            selected={
              value !== undefined
                ? yearItem.value === value
                : yearItem.value === selectedYearItem?.value
            }
          >
            {yearItem.label}
          </option>
        {/each}
      </select>
      <span
        class="flex items-center gap-1 ps-2 pe-1.5 text-sm font-medium select-none"
        aria-hidden="true"
      >
        {yearItems.find((item) => item.value === value)?.label || selectedYearItem?.label || value}
        <ChevronDownIcon class="size-4" />
      </span>
    {/snippet}
  </RangeCalendarPrimitive.YearSelect>
</span>

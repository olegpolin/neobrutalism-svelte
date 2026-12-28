---
title: Calendar
description: A calendar component that allows users to select a date or a range of dates.
doc: https://bits-ui.com/docs/components/calendar
api: https://bits-ui.com/docs/components/calendar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type CalendarDate } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  let value = $state<CalendarDate | undefined>(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value captionLayout="dropdown" class="rounded-lg border shadow-md" />
```

## Installation

<InstallCommand name="calendar" />

## Usage

```svelte
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  let value = $state(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value class="rounded-lg border shadow-md" />
```

The `<Calendar />` component is built on top of the [Bits UI Calendar](https://bits-ui.com/docs/components/calendar) component, which uses the [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/index.html) package to handle dates.

## Date Picker

You can use the `<Calendar />` component to build a date picker. See the [Date Picker](/docs/components/date-picker) page for more information.

## Basic

A basic calendar component. The calendar has no frame of its own, so it can sit in a card or a popover. We used `class="rounded-lg border"` to add one.

```svelte run
<script lang="ts">
  import { Calendar } from '#lib/components/ui/calendar/index.js';
</script>

<Calendar type="single" class="rounded-lg border" />
```

## Range Calendar

Use the [`RangeCalendar`](/docs/components/range-calendar) component to enable range selection.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import type { DateRange } from 'bits-ui';
  import * as Card from '#lib/components/ui/card/index.js';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const end = today(getLocalTimeZone());

  let value = $state<DateRange | undefined>({ start: end.subtract({ days: 30 }), end });
</script>

<Card.Root class="w-fit p-0">
  <Card.Content class="p-0">
    <RangeCalendar bind:value numberOfMonths={2} maxValue={end} />
  </Card.Content>
</Card.Root>
```

## Month and Year Selector

Use `captionLayout="dropdown"` to show month and year dropdowns.

```svelte run
<script lang="ts">
  import { Calendar } from '#lib/components/ui/calendar/index.js';
</script>

<Calendar type="single" captionLayout="dropdown" class="rounded-lg border" />
```

## Presets

```svelte run
<script lang="ts">
  import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const presets = [
    { label: 'Today', value: 0 },
    { label: 'Tomorrow', value: 1 },
    { label: 'In 3 days', value: 3 },
    { label: 'In a week', value: 7 },
  ];

  const now = today(getLocalTimeZone());

  let value = $state<CalendarDate | undefined>(now);
  let placeholder = $state<CalendarDate>(now);
</script>

<Card.Root class="w-fit" size="sm">
  <Card.Content>
    <Calendar type="single" bind:value bind:placeholder fixedWeeks class="p-0" />
  </Card.Content>
  <Card.Footer class="grid grid-cols-2 gap-3 pb-4">
    {#each presets as preset (preset.value)}
      <Button
        variant="outline"
        size="sm"
        onclick={() => (value = placeholder = now.add({ days: preset.value }))}
      >
        {preset.label}
      </Button>
    {/each}
  </Card.Footer>
</Card.Root>
```

## Date and Time Picker

```svelte run
<script lang="ts">
  import Clock2Icon from '@lucide/svelte/icons/clock-2';
  import { getLocalTimeZone, today, type CalendarDate } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';

  const times = [
    { id: 'time-from', label: 'Start Time', value: '10:30:00' },
    { id: 'time-to', label: 'End Time', value: '12:30:00' },
  ];

  let value = $state<CalendarDate | undefined>(today(getLocalTimeZone()).set({ day: 12 }));
</script>

<Card.Root size="sm" class="w-fit">
  <Card.Content>
    <Calendar type="single" bind:value class="p-0" />
  </Card.Content>
  <Card.Footer>
    <Field.Group class="gap-4">
      {#each times as time (time.id)}
        <Field.Field>
          <Field.Label for={time.id}>{time.label}</Field.Label>
          <InputGroup.Root>
            <InputGroup.Input
              id={time.id}
              type="time"
              step="1"
              value={time.value}
              class="appearance-none [&::-webkit-calendar-picker-indicator]:hidden"
            />
            <InputGroup.Addon>
              <Clock2Icon />
            </InputGroup.Addon>
          </InputGroup.Root>
        </Field.Field>
      {/each}
    </Field.Group>
  </Card.Footer>
</Card.Root>
```

## Booked Dates

Use `isDateUnavailable` to strike out dates that cannot be picked.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type CalendarDate } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const month = today(getLocalTimeZone()).set({ day: 1 });

  let value = $state<CalendarDate | undefined>(month.add({ days: 2 }));
</script>

<Calendar
  type="single"
  bind:value
  isDateUnavailable={(date) => date.month === month.month && date.day >= 12 && date.day <= 26}
  class="rounded-lg border"
/>
```

## Custom Cell Size

You can customize the size of calendar cells using the `--cell-size` CSS variable, and render more than the number of the day with the `day` snippet.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, isWeekend, today } from '@internationalized/date';
  import type { DateRange } from 'bits-ui';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Day, RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone()).set({ day: 8 });

  let value = $state<DateRange | undefined>({ start, end: start.add({ days: 10 }) });
</script>

<Card.Root class="w-fit p-0">
  <Card.Content class="p-0">
    <RangeCalendar
      bind:value
      captionLayout="dropdown"
      monthFormat="long"
      class="[--cell-size:--spacing(9)] md:[--cell-size:--spacing(12)]"
    >
      {#snippet day({ day, outsideMonth })}
        <Day>
          {day.day}
          {#if !outsideMonth}
            <span class="hidden md:inline">{isWeekend(day, 'en-US') ? '$120' : '$100'}</span>
          {/if}
        </Day>
      {/snippet}
    </RangeCalendar>
  </Card.Content>
</Card.Root>
```

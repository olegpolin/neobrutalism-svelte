---
title: Date Picker
description: A date picker component with range and presets.
---

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { DateFormatter, getLocalTimeZone, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const df = new DateFormatter('en-US', { dateStyle: 'long' });

  let value = $state<DateValue | undefined>();
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline" class="w-56 justify-between">
        {value ? df.format(value.toDate(getLocalTimeZone())) : 'Pick a date'}
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-auto p-0" align="start" sideOffset={8}>
    <Calendar type="single" bind:value />
  </Popover.Content>
</Popover.Root>
```

## Installation

The Date Picker is built using a composition of the `<Popover />` and either the `<Calendar />` or `<RangeCalendar />` components.

See installation instructions for the [Popover](/docs/components/popover#installation), [Calendar](/docs/components/calendar#installation), and [Range Calendar](/docs/components/range-calendar#installation) components.

## Usage

```svelte
<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import { DateFormatter, getLocalTimeZone, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const df = new DateFormatter('en-US', { dateStyle: 'long' });

  let value = $state<DateValue>();
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline" class="w-72 justify-start">
        <CalendarIcon data-icon="inline-start" />
        {value ? df.format(value.toDate(getLocalTimeZone())) : 'Select a date'}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-auto p-0">
    <Calendar bind:value type="single" initialFocus captionLayout="dropdown" />
  </Popover.Content>
</Popover.Root>
```

## Composition

A date picker is built from `Popover` and `Calendar` (there is no `DatePicker` root component):

```
Popover.Root
├── Popover.Trigger
└── Popover.Content
    └── Calendar
```

## Basic

A basic date picker component.

```svelte run
<script lang="ts">
  import { DateFormatter, getLocalTimeZone, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const df = new DateFormatter('en-US', { dateStyle: 'long' });

  let value = $state<DateValue | undefined>();
</script>

<Field.Field class="w-48">
  <Field.Label for="date-picker-simple">Date</Field.Label>
  <Popover.Root>
    <Popover.Trigger id="date-picker-simple">
      {#snippet child({ props })}
        <Button {...props} variant="outline" class="justify-start">
          {value ? df.format(value.toDate(getLocalTimeZone())) : 'Pick a date'}
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Content class="w-auto p-0" align="start" sideOffset={8}>
      <Calendar type="single" bind:value />
    </Popover.Content>
  </Popover.Root>
</Field.Field>
```

## Range Picker

A date picker component for selecting a range of dates.

```svelte run
<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import { CalendarDate, DateFormatter, getLocalTimeZone, today } from '@internationalized/date';
  import type { DateRange } from 'bits-ui';
  import { MediaQuery } from 'svelte/reactivity';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const df = new DateFormatter('en-US', { dateStyle: 'medium' });
  const start = new CalendarDate(today(getLocalTimeZone()).year, 1, 20);

  const isMobile = new MediaQuery('max-width: 767px');

  let value = $state<DateRange | undefined>({ start, end: start.add({ days: 20 }) });
</script>

<Field.Field class="w-64">
  <Field.Label for="date-picker-range">Date Picker Range</Field.Label>
  <Popover.Root>
    <Popover.Trigger id="date-picker-range">
      {#snippet child({ props })}
        <Button {...props} variant="outline" class="justify-start">
          <CalendarIcon data-icon="inline-start" />
          {#if value?.start && value.end}
            {df.formatRange(
              value.start.toDate(getLocalTimeZone()),
              value.end.toDate(getLocalTimeZone()),
            )}
          {:else if value?.start}
            {df.format(value.start.toDate(getLocalTimeZone()))}
          {:else}
            Pick a date
          {/if}
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Content class="w-auto p-0" align="start" sideOffset={8}>
      <RangeCalendar bind:value numberOfMonths={isMobile.current ? 1 : 2} />
    </Popover.Content>
  </Popover.Root>
</Field.Field>
```

## Date of Birth

A date picker component for selecting a date of birth. This component includes a dropdown caption layout for month and year selection.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  let open = $state(false);
  let value = $state<DateValue | undefined>();
</script>

<Field.Field class="w-48">
  <Field.Label for="date">Date of birth</Field.Label>
  <Popover.Root bind:open>
    <Popover.Trigger id="date">
      {#snippet child({ props })}
        <Button {...props} variant="outline" class="justify-start">
          {value ? value.toDate(getLocalTimeZone()).toLocaleDateString() : 'Select date'}
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Content class="w-auto p-0" align="start" sideOffset={8}>
      <Calendar
        type="single"
        bind:value
        captionLayout="dropdown"
        onValueChange={() => (open = false)}
      />
    </Popover.Content>
  </Popover.Root>
</Field.Field>
```

## Input

A date picker component with an input field for selecting a date.

```svelte run
<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import { CalendarDate, getLocalTimeZone, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  function formatDate(date: DateValue | undefined) {
    if (!date) return '';
    return date.toDate(getLocalTimeZone()).toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  const initial = new CalendarDate(2025, 6, 1);

  let open = $state(false);
  let value = $state<DateValue | undefined>(initial);
  let month = $state<DateValue | undefined>(initial);
  let inputValue = $state(formatDate(initial));

  function parseInput(text: string) {
    inputValue = text;
    const date = new Date(text);
    if (isNaN(date.getTime())) return;
    value = month = new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
  }
</script>

<Field.Field class="w-56">
  <Field.Label for="date-required">Subscription Date</Field.Label>
  <InputGroup.Root>
    <InputGroup.Input
      id="date-required"
      placeholder="June 01, 2025"
      bind:value={() => inputValue, parseInput}
      onkeydown={(e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          open = true;
        }
      }}
    />
    <InputGroup.Addon align="inline-end">
      <Popover.Root bind:open>
        <Popover.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} variant="ghost" size="icon-xs" aria-label="Select date">
              <CalendarIcon />
            </InputGroup.Button>
          {/snippet}
        </Popover.Trigger>
        <Popover.Content class="w-auto p-0" align="end" alignOffset={-8} sideOffset={12}>
          <Calendar
            type="single"
            bind:value
            bind:placeholder={month}
            onValueChange={(date) => {
              inputValue = formatDate(date);
              open = false;
            }}
          />
        </Popover.Content>
      </Popover.Root>
    </InputGroup.Addon>
  </InputGroup.Root>
</Field.Field>
```

## Time Picker

A date picker component with a time input field for selecting a time.

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { DateFormatter, getLocalTimeZone, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const df = new DateFormatter('en-US', { dateStyle: 'medium' });

  let open = $state(false);
  let value = $state<DateValue | undefined>();
</script>

<Field.Group class="max-w-xs flex-row">
  <Field.Field>
    <Field.Label for="date-picker-optional">Date</Field.Label>
    <Popover.Root bind:open>
      <Popover.Trigger id="date-picker-optional">
        {#snippet child({ props })}
          <Button {...props} variant="outline" class="justify-between">
            {value ? df.format(value.toDate(getLocalTimeZone())) : 'Select date'}
            <ChevronDownIcon data-icon="inline-end" />
          </Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Content class="w-auto p-0" align="start" sideOffset={8}>
        <Calendar
          type="single"
          bind:value
          captionLayout="dropdown"
          onValueChange={() => (open = false)}
        />
      </Popover.Content>
    </Popover.Root>
  </Field.Field>
  <Field.Field class="w-32">
    <Field.Label for="time-picker-optional">Time</Field.Label>
    <Input
      type="time"
      id="time-picker-optional"
      step="1"
      value="10:30:00"
      class="appearance-none [&::-webkit-calendar-picker-indicator]:hidden"
    />
  </Field.Field>
</Field.Group>
```

## Natural Language Picker

To accept text such as "tomorrow" or "in 2 days", parse the input with the [`chrono-node`](https://github.com/wanasit/chrono) library. Install it, then replace `parseInput` in the [input](#input) example:

```ts
import { parseDate } from 'chrono-node';

function parseInput(text: string) {
  inputValue = text;
  const date = parseDate(text);
  if (!date) return;
  value = month = new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
}
```

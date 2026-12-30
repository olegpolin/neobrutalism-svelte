---
title: Range Calendar
description: A calendar component that allows users to select a range of dates.
doc: https://bits-ui.com/docs/components/range-calendar
api: https://bits-ui.com/docs/components/range-calendar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone());

  let value = $state({ start, end: start.add({ days: 7 }) });
</script>

<RangeCalendar bind:value class="rounded-lg border shadow-md" />
```

## Installation

<InstallCommand name="range-calendar" />

## Usage

```svelte
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone());

  let value = $state({ start, end: start.add({ days: 7 }) });
</script>

<RangeCalendar bind:value class="rounded-lg border shadow-md" />
```

## About

The `<RangeCalendar />` component is built on top of the [Bits UI Range Calendar](https://www.bits-ui.com/docs/components/range-calendar) component, which uses the [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/index.html) package to handle dates.

## Multiple Months

Use `numberOfMonths` to show more than one month.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone()).set({ day: 20 });

  let value = $state({ start, end: start.add({ days: 20 }) });
</script>

<RangeCalendar bind:value numberOfMonths={2} class="rounded-lg border shadow-md" />
```

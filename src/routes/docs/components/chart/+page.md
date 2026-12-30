---
title: Chart
description: Beautiful charts. Built using LayerChart. Copy and paste into your apps.
doc: https://layerchart.com
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { date: 'Apr 1', desktop: 222, mobile: 150 },
    { date: 'Apr 2', desktop: 97, mobile: 180 },
    { date: 'Apr 3', desktop: 167, mobile: 120 },
    { date: 'Apr 4', desktop: 242, mobile: 260 },
    { date: 'Apr 5', desktop: 373, mobile: 290 },
    { date: 'Apr 6', desktop: 301, mobile: 340 },
    { date: 'Apr 7', desktop: 245, mobile: 180 },
    { date: 'Apr 8', desktop: 409, mobile: 320 },
    { date: 'Apr 9', desktop: 59, mobile: 110 },
    { date: 'Apr 10', desktop: 261, mobile: 190 },
    { date: 'Apr 11', desktop: 327, mobile: 350 },
    { date: 'Apr 12', desktop: 292, mobile: 210 },
    { date: 'Apr 13', desktop: 342, mobile: 380 },
    { date: 'Apr 14', desktop: 137, mobile: 220 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;

  const charts = ['desktop', 'mobile'] as const;

  let activeChart = $state<(typeof charts)[number]>('desktop');
</script>

<Card.Root class="w-full gap-0 py-0">
  <Card.Header class="flex flex-col items-stretch gap-0 border-b p-0! sm:flex-row">
    <div class="flex flex-1 flex-col justify-center gap-1 px-5 py-4">
      <Card.Title>Bar Chart - Interactive</Card.Title>
      <Card.Description>Showing total visitors for the last 2 weeks</Card.Description>
    </div>
    <div class="flex">
      {#each charts as key (key)}
        <button
          aria-pressed={activeChart === key}
          class="flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-start even:border-s hover:bg-muted focus-visible:-outline-offset-3 aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:border-s sm:border-t-0"
          onclick={() => (activeChart = key)}
        >
          <span class="text-xs">{chartConfig[key].label}</span>
          <span class="text-2xl leading-none font-bold">
            {chartData.reduce((total, day) => total + day[key], 0).toLocaleString()}
          </span>
        </button>
      {/each}
    </div>
  </Card.Header>
  <Card.Content class="p-5">
    <Chart.Container config={chartConfig} class="aspect-auto h-60 w-full">
      <BarChart
        data={chartData}
        x="date"
        axis="x"
        series={[{ key: activeChart, ...chartConfig[activeChart] }]}
        props={{
          bars: { motion: { type: 'tween', duration: 200 } },
          xAxis: { tickSpacing: 60 },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip />
        {/snippet}
      </BarChart>
    </Chart.Container>
  </Card.Content>
</Card.Root>
```

## Component

We use [LayerChart](https://layerchart.com) under the hood. You build your charts using LayerChart components and only bring in custom components, such as `Chart.Tooltip`, when and where you need it.

```svelte
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    // ...
  ];

  const chartConfig = {
    // ...
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig}>
  <BarChart data={chartData} x="date" y="value">
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

We do not wrap LayerChart. This means you're not locked into an abstraction. When a new LayerChart version is released, you can follow the official upgrade path to upgrade your charts.

`Chart.Container` draws the ink outline around bars, areas, slices and points, so a mark only needs a fill color.

## Installation

<InstallCommand name="chart" />

## Your First Chart

Let's build a bar chart with an axis, grid, tooltip, and legend.

### Define your data

The following data represents the number of desktop and mobile users for each month. Your data can be in any shape.

```ts
const chartData = [
  { month: 'March', desktop: 186, mobile: 80 },
  { month: 'April', desktop: 305, mobile: 200 },
  { month: 'May', desktop: 237, mobile: 120 },
  { month: 'June', desktop: 73, mobile: 190 },
  { month: 'July', desktop: 209, mobile: 130 },
  { month: 'August', desktop: 214, mobile: 140 },
];
```

### Define your chart config

The chart config holds configuration for the chart. This is where you place human-readable strings, such as labels, icons, and color tokens for theming.

```ts
const chartConfig = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies Chart.ChartConfig;
```

### Build your chart

We're using the `BarChart` component, which is one of LayerChart's simplified charts. These components handle a lot of the common chart scaffolding for you, while allowing you to customize them to your liking.

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'March', desktop: 186, mobile: 80 },
    { month: 'April', desktop: 305, mobile: 200 },
    { month: 'May', desktop: 237, mobile: 120 },
    { month: 'June', desktop: 73, mobile: 190 },
    { month: 'July', desktop: 209, mobile: 130 },
    { month: 'August', desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<div class="w-full max-w-xl rounded-lg border bg-card p-4">
  <Chart.Container config={chartConfig} class="min-h-50 w-full">
    <BarChart
      data={chartData}
      x="month"
      axis="x"
      seriesLayout="group"
      bandPadding={0.25}
      tooltipContext={false}
      series={[
        { key: 'desktop', ...chartConfig.desktop },
        { key: 'mobile', ...chartConfig.mobile },
      ]}
    />
  </Chart.Container>
</div>
```

### Format the axis ticks

The `props` prop is how you can pass custom props to the various components that make up the chart. Here we shorten the month name on the x axis to its first three letters.

```svelte {9-11}
<Chart.Container config={chartConfig} class="min-h-50 w-full">
  <BarChart
    data={chartData}
    x="month"
    axis="x"
    seriesLayout="group"
    bandPadding={0.25}
    tooltipContext={false}
    props={{
      xAxis: { format: (month) => month.slice(0, 3) }
    }}
    series={[
      { key: 'desktop', ...chartConfig.desktop },
      { key: 'mobile', ...chartConfig.mobile }
    ]}
  />
</Chart.Container>
```

### Add a tooltip and a legend

Remove `tooltipContext={false}` and render `Chart.Tooltip` in the `tooltip` snippet, then set the `legend` prop.

```svelte run
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'March', desktop: 186, mobile: 80 },
    { month: 'April', desktop: 305, mobile: 200 },
    { month: 'May', desktop: 237, mobile: 120 },
    { month: 'June', desktop: 73, mobile: 190 },
    { month: 'July', desktop: 209, mobile: 130 },
    { month: 'August', desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<div class="w-full max-w-xl rounded-lg border bg-card p-4">
  <Chart.Container config={chartConfig} class="min-h-50 w-full">
    <BarChart
      data={chartData}
      x="month"
      axis="x"
      seriesLayout="group"
      bandPadding={0.25}
      legend
      props={{
        xAxis: { format: (month) => month.slice(0, 3) },
      }}
      series={[
        { key: 'desktop', ...chartConfig.desktop },
        { key: 'mobile', ...chartConfig.mobile },
      ]}
    >
      {#snippet tooltip()}
        <Chart.Tooltip />
      {/snippet}
    </BarChart>
  </Chart.Container>
</div>
```

## Area

Set `fillOpacity` to `1` for a solid area. Use `seriesLayout="stack"` when there is more than one series, so that areas never cover each other.

```svelte run
<script lang="ts">
  import { AreaChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { date: new Date(2024, 0), desktop: 186, mobile: 80 },
    { date: new Date(2024, 1), desktop: 305, mobile: 200 },
    { date: new Date(2024, 2), desktop: 237, mobile: 120 },
    { date: new Date(2024, 3), desktop: 73, mobile: 190 },
    { date: new Date(2024, 4), desktop: 209, mobile: 130 },
    { date: new Date(2024, 5), desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;
</script>

<div class="w-full max-w-xl rounded-lg border bg-card p-4">
  <Chart.Container config={chartConfig}>
    <AreaChart
      data={chartData}
      x="date"
      axis="x"
      seriesLayout="stack"
      props={{
        area: { fillOpacity: 1, line: false },
        xAxis: { format: (date: Date) => date.toLocaleDateString('en-US', { month: 'short' }) },
      }}
      series={[
        { key: 'mobile', ...chartConfig.mobile },
        { key: 'desktop', ...chartConfig.desktop },
      ]}
    >
      {#snippet tooltip()}
        <Chart.Tooltip
          labelFormatter={(date: Date) => date.toLocaleDateString('en-US', { month: 'long' })}
        />
      {/snippet}
    </AreaChart>
  </Chart.Container>
</div>
```

## Line

A line has no outline of its own. Draw a wider `Spline` in the border color below the marks to keep pale colors readable.

```svelte run
<script lang="ts">
  import { LineChart, Spline } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { date: new Date(2024, 0), desktop: 186, mobile: 80 },
    { date: new Date(2024, 1), desktop: 305, mobile: 200 },
    { date: new Date(2024, 2), desktop: 237, mobile: 120 },
    { date: new Date(2024, 3), desktop: 73, mobile: 190 },
    { date: new Date(2024, 4), desktop: 209, mobile: 130 },
    { date: new Date(2024, 5), desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-4)' },
  } satisfies Chart.ChartConfig;
</script>

<div class="w-full max-w-xl rounded-lg border bg-card p-4">
  <Chart.Container config={chartConfig}>
    <LineChart
      data={chartData}
      x="date"
      axis="x"
      points
      props={{
        spline: { strokeWidth: 4 },
        xAxis: { format: (date: Date) => date.toLocaleDateString('en-US', { month: 'short' }) },
      }}
      series={[
        { key: 'desktop', ...chartConfig.desktop },
        { key: 'mobile', ...chartConfig.mobile },
      ]}
    >
      {#snippet belowMarks()}
        <Spline seriesKey="desktop" stroke="var(--border)" strokeWidth={8} />
        <Spline seriesKey="mobile" stroke="var(--border)" strokeWidth={8} />
      {/snippet}
      {#snippet tooltip()}
        <Chart.Tooltip
          indicator="dashed"
          labelFormatter={(date: Date) => date.toLocaleDateString('en-US', { month: 'long' })}
        />
      {/snippet}
    </LineChart>
  </Chart.Container>
</div>
```

## Pie

Set `innerRadius` to turn the pie into a donut.

```svelte run
<script lang="ts">
  import { PieChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
    { browser: 'firefox', visitors: 187, color: 'var(--color-firefox)' },
    { browser: 'edge', visitors: 173, color: 'var(--color-edge)' },
    { browser: 'other', visitors: 90, color: 'var(--color-other)' },
  ];

  const chartConfig = {
    chrome: { label: 'Chrome', color: 'var(--chart-1)' },
    safari: { label: 'Safari', color: 'var(--chart-2)' },
    firefox: { label: 'Firefox', color: 'var(--chart-3)' },
    edge: { label: 'Edge', color: 'var(--chart-4)' },
    other: { label: 'Other', color: 'var(--chart-5)' },
  } satisfies Chart.ChartConfig;
</script>

<div class="w-full max-w-xl rounded-lg border bg-card p-4">
  <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
    <PieChart data={chartData} key="browser" value="visitors" c="color" padding={4}>
      {#snippet tooltip()}
        <Chart.Tooltip hideLabel nameKey="browser" />
      {/snippet}
    </PieChart>
  </Chart.Container>
</div>
```

## Radar

A radar chart is a `radial` line chart with a closed, filled spline. The curve comes from D3:

```bash
npm install -D d3-shape @types/d3-shape
```

```svelte run
<script lang="ts">
  import { curveLinearClosed } from 'd3-shape';
  import { LineChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'January', desktop: 186 },
    { month: 'February', desktop: 305 },
    { month: 'March', desktop: 237 },
    { month: 'April', desktop: 273 },
    { month: 'May', desktop: 209 },
    { month: 'June', desktop: 214 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;
</script>

<div class="w-full max-w-xl rounded-lg border bg-card p-4">
  <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-72">
    <LineChart
      data={chartData}
      x="month"
      radial
      points
      padding={24}
      tooltipContext={{ mode: 'quadtree' }}
      props={{
        grid: { radialY: 'linear' },
        spline: {
          curve: curveLinearClosed,
          fill: 'var(--color-desktop)',
          stroke: 'var(--border)',
          strokeWidth: 2,
        },
        xAxis: { tickLength: 0 },
        yAxis: { format: () => '' },
      }}
      series={[{ key: 'desktop', ...chartConfig.desktop }]}
    >
      {#snippet tooltip()}
        <Chart.Tooltip indicator="line" />
      {/snippet}
    </LineChart>
  </Chart.Container>
</div>
```

## Chart Config

The chart config is where you define the labels, icons and colors for a chart. It is intentionally decoupled from chart data, so you can share config and color tokens between charts.

```svelte
<script lang="ts">
  import MonitorIcon from '@lucide/svelte/icons/monitor';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartConfig = {
    desktop: {
      label: 'Desktop',
      icon: MonitorIcon,
      color: 'var(--chart-1)',
    },
    mobile: {
      label: 'Mobile',
      // Instead of `color`, a theme object with 'light' and 'dark' keys
      theme: {
        light: '#2563eb',
        dark: '#dc2626',
      },
    },
  } satisfies Chart.ChartConfig;
</script>
```

## Theming

Charts come with five colors, `--chart-1` to `--chart-5`. The first one follows the main color of your theme. You can use CSS variables (recommended) or color values in any color format, such as hex, hsl, or oklch.

To use a color from the config in your chart, reference it with the format `var(--color-KEY)`.

```svelte
<Bar fill="var(--color-desktop)" />
```

```ts
const chartData = [
  { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
];
```

```svelte
<Label class="fill-(--color-desktop)" />
```

## Tooltip

A chart tooltip contains a label, name, indicator and value. You can turn on/off any of these using the `hideLabel` and `hideIndicator` props and customize the indicator style using the `indicator` prop.

<div class="typeset-scroll">

| Prop             | Type                      | Description                                             |
| :--------------- | :------------------------ | :------------------------------------------------------ |
| `labelKey`       | string                    | The config or data key to use for the label.            |
| `nameKey`        | string                    | The config or data key to use for the name.             |
| `indicator`      | `dot`, `line` or `dashed` | The indicator style for the tooltip.                    |
| `hideLabel`      | boolean                   | Whether to hide the label.                              |
| `hideIndicator`  | boolean                   | Whether to hide the indicator.                          |
| `label`          | string                    | A custom label for the tooltip.                         |
| `labelFormatter` | function                  | A function to format the label.                         |
| `formatter`      | Snippet                   | A snippet to provide flexible rendering of the tooltip. |

</div>

Colors are automatically referenced from the chart config.

### Custom keys

To use a custom key for tooltip label and names, use the `labelKey` and `nameKey` props.

```svelte
<script lang="ts">
  const chartData = [
    { browser: 'chrome', visitors: 187, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
  ];

  const chartConfig = {
    visitors: { label: 'Total Visitors' },
    chrome: { label: 'Chrome', color: 'var(--chart-1)' },
    safari: { label: 'Safari', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Chart.Tooltip labelKey="visitors" nameKey="browser" />
```

This will use `Total Visitors` for label and `Chrome` and `Safari` for the tooltip names.

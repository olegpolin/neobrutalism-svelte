<script lang="ts">
  import { AreaChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const data = Array.from({ length: 90 }, (_, day) => ({
    date: new Date(2026, 3, day + 1),
    mobile: Math.round(220 + 70 * Math.sin(day / 6) + 50 * Math.sin(day * 1.3)),
    desktop: Math.round(260 + 90 * Math.sin(day / 9 + 2) + 70 * Math.sin(day * 0.9)),
  }));

  const config = {
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;

  const series = Object.entries(config).map(([key, value]) => ({ key, ...value }));

  const ranges = [
    { days: '90', label: '3 months' },
    { days: '30', label: '30 days' },
    { days: '7', label: '7 days' },
  ];

  let days = $state('90');

  const format = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
</script>

<Card.Root>
  <Card.Header class="flex flex-wrap items-center justify-between gap-4">
    <div>
      <Card.Title>Total visitors</Card.Title>
      <Card.Description>Desktop and mobile, last {days} days</Card.Description>
    </div>
    <ToggleGroup.Root
      type="single"
      variant="outline"
      aria-label="Time range"
      bind:value={() => days, (value) => (days = value || days)}
    >
      {#each ranges as { days, label } (days)}
        <ToggleGroup.Item value={days}>{label}</ToggleGroup.Item>
      {/each}
    </ToggleGroup.Root>
  </Card.Header>
  <Card.Content>
    <Chart.Container {config} class="aspect-auto h-64 w-full">
      <AreaChart
        data={data.slice(-days)}
        x="date"
        axis="x"
        seriesLayout="stack"
        legend
        {series}
        props={{
          area: { fillOpacity: 1, line: false },
          xAxis: { format, ticks: days === '7' ? 7 : undefined },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip labelFormatter={format} />
        {/snippet}
      </AreaChart>
    </Chart.Container>
  </Card.Content>
</Card.Root>

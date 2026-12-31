<script lang="ts">
  import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
  import { AreaChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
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
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Area Chart - Stacked</Card.Title>
    <Card.Description>January - June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="aspect-auto h-60 w-full">
      <AreaChart
        data={chartData}
        x="date"
        axis="x"
        xPadding={[16, 16]}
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
  </Card.Content>
  <Card.Footer class="gap-2 font-medium">
    Trending up by 5.2% this month <TrendingUpIcon class="size-4" />
  </Card.Footer>
</Card.Root>

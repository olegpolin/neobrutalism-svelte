<script lang="ts">
  import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
  import { curveLinearClosed } from 'd3-shape';
  import { LineChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 73, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'June', desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Radar Chart - Multiple</Card.Title>
    <Card.Description>January - June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="aspect-auto h-60 w-full">
      <LineChart
        data={chartData}
        x="month"
        radial
        padding={16}
        tooltipContext={{ mode: 'quadtree' }}
        props={{
          grid: { radialY: 'linear' },
          spline: { curve: curveLinearClosed, stroke: 'var(--border)', strokeWidth: 2 },
          xAxis: { tickLength: 0 },
          yAxis: { format: () => '' },
        }}
        series={[
          { key: 'desktop', ...chartConfig.desktop, props: { fill: 'var(--color-desktop)' } },
          { key: 'mobile', ...chartConfig.mobile, props: { fill: 'var(--color-mobile)' } },
        ]}
      >
        {#snippet tooltip()}
          <Chart.Tooltip />
        {/snippet}
      </LineChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="gap-2 font-medium">
    Trending up by 5.2% this month <TrendingUpIcon class="size-4" />
  </Card.Footer>
</Card.Root>

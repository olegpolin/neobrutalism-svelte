<script lang="ts">
  import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
  import { PieChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
    { browser: 'firefox', visitors: 287, color: 'var(--color-firefox)' },
    { browser: 'edge', visitors: 173, color: 'var(--color-edge)' },
    { browser: 'other', visitors: 190, color: 'var(--color-other)' },
  ];

  const chartConfig = {
    chrome: { label: 'Chrome', color: 'var(--chart-1)' },
    safari: { label: 'Safari', color: 'var(--chart-2)' },
    firefox: { label: 'Firefox', color: 'var(--chart-3)' },
    edge: { label: 'Edge', color: 'var(--chart-4)' },
    other: { label: 'Other', color: 'var(--chart-5)' },
  } satisfies Chart.ChartConfig;

  const total = chartData.reduce((sum, { visitors }) => sum + visitors, 0).toLocaleString();
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Pie Chart - Donut with Text</Card.Title>
    <Card.Description>January - June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="aspect-auto h-60 w-full">
      <PieChart
        data={chartData}
        key="browser"
        value="visitors"
        c="color"
        innerRadius={0.6}
        padding={4}
      >
        {#snippet aboveMarks()}
          <Text
            value={total}
            textAnchor="middle"
            class="fill-foreground text-3xl! font-bold"
            dy={4}
          />
          <Text value="Visitors" textAnchor="middle" class="fill-muted-foreground" dy={24} />
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel nameKey="browser" />
        {/snippet}
      </PieChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="gap-2 font-medium">
    Trending up by 5.2% this month <TrendingUpIcon class="size-4" />
  </Card.Footer>
</Card.Root>

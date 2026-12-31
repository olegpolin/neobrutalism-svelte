<script lang="ts">
  import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
  import { ArcChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [{ browser: 'safari', visitors: 200 }];

  const chartConfig = {
    safari: { label: 'Safari', color: 'var(--chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Radial Chart - Text</Card.Title>
    <Card.Description>January - June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="aspect-auto h-60 w-full">
      <ArcChart
        data={chartData}
        key="browser"
        label="browser"
        value="visitors"
        maxValue={300}
        innerRadius={0.7}
        padding={4}
        tooltipContext={false}
        props={{
          arc: { track: { fill: 'var(--muted)', stroke: 'var(--border)', strokeWidth: 2 } },
        }}
        series={[{ key: 'safari', ...chartConfig.safari, data: chartData }]}
      >
        {#snippet aboveMarks()}
          <Text
            value={String(chartData[0].visitors)}
            textAnchor="middle"
            class="fill-foreground text-4xl! font-bold"
            dy={4}
          />
          <Text value="Visitors" textAnchor="middle" class="fill-muted-foreground" dy={24} />
        {/snippet}
      </ArcChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="gap-2 font-medium">
    Trending up by 5.2% this month <TrendingUpIcon class="size-4" />
  </Card.Footer>
</Card.Root>

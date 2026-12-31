<script lang="ts">
  import { AreaChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import * as Select from '#lib/components/ui/select/index.js';

  const chartData = [
    { date: new Date(2024, 3, 1), desktop: 222, mobile: 150 },
    { date: new Date(2024, 3, 2), desktop: 97, mobile: 180 },
    { date: new Date(2024, 3, 3), desktop: 167, mobile: 120 },
    { date: new Date(2024, 3, 4), desktop: 242, mobile: 260 },
    { date: new Date(2024, 3, 5), desktop: 373, mobile: 290 },
    { date: new Date(2024, 3, 6), desktop: 301, mobile: 340 },
    { date: new Date(2024, 3, 7), desktop: 245, mobile: 180 },
    { date: new Date(2024, 3, 8), desktop: 409, mobile: 320 },
    { date: new Date(2024, 3, 9), desktop: 59, mobile: 110 },
    { date: new Date(2024, 3, 10), desktop: 261, mobile: 190 },
    { date: new Date(2024, 3, 11), desktop: 327, mobile: 350 },
    { date: new Date(2024, 3, 12), desktop: 292, mobile: 210 },
    { date: new Date(2024, 3, 13), desktop: 342, mobile: 380 },
    { date: new Date(2024, 3, 14), desktop: 137, mobile: 220 },
    { date: new Date(2024, 3, 15), desktop: 120, mobile: 170 },
    { date: new Date(2024, 3, 16), desktop: 138, mobile: 190 },
    { date: new Date(2024, 3, 17), desktop: 446, mobile: 360 },
    { date: new Date(2024, 3, 18), desktop: 364, mobile: 410 },
    { date: new Date(2024, 3, 19), desktop: 243, mobile: 180 },
    { date: new Date(2024, 3, 20), desktop: 89, mobile: 150 },
    { date: new Date(2024, 3, 21), desktop: 137, mobile: 200 },
    { date: new Date(2024, 3, 22), desktop: 224, mobile: 170 },
    { date: new Date(2024, 3, 23), desktop: 138, mobile: 230 },
    { date: new Date(2024, 3, 24), desktop: 387, mobile: 290 },
    { date: new Date(2024, 3, 25), desktop: 215, mobile: 250 },
    { date: new Date(2024, 3, 26), desktop: 75, mobile: 130 },
    { date: new Date(2024, 3, 27), desktop: 383, mobile: 420 },
    { date: new Date(2024, 3, 28), desktop: 122, mobile: 180 },
    { date: new Date(2024, 3, 29), desktop: 315, mobile: 240 },
    { date: new Date(2024, 3, 30), desktop: 454, mobile: 380 },
    { date: new Date(2024, 4, 1), desktop: 165, mobile: 220 },
    { date: new Date(2024, 4, 2), desktop: 293, mobile: 310 },
    { date: new Date(2024, 4, 3), desktop: 247, mobile: 190 },
    { date: new Date(2024, 4, 4), desktop: 385, mobile: 420 },
    { date: new Date(2024, 4, 5), desktop: 481, mobile: 390 },
    { date: new Date(2024, 4, 6), desktop: 498, mobile: 520 },
    { date: new Date(2024, 4, 7), desktop: 388, mobile: 300 },
    { date: new Date(2024, 4, 8), desktop: 149, mobile: 210 },
    { date: new Date(2024, 4, 9), desktop: 227, mobile: 180 },
    { date: new Date(2024, 4, 10), desktop: 293, mobile: 330 },
    { date: new Date(2024, 4, 11), desktop: 335, mobile: 270 },
    { date: new Date(2024, 4, 12), desktop: 197, mobile: 240 },
    { date: new Date(2024, 4, 13), desktop: 197, mobile: 160 },
    { date: new Date(2024, 4, 14), desktop: 448, mobile: 490 },
    { date: new Date(2024, 4, 15), desktop: 473, mobile: 380 },
    { date: new Date(2024, 4, 16), desktop: 338, mobile: 400 },
    { date: new Date(2024, 4, 17), desktop: 499, mobile: 420 },
    { date: new Date(2024, 4, 18), desktop: 315, mobile: 350 },
    { date: new Date(2024, 4, 19), desktop: 235, mobile: 180 },
    { date: new Date(2024, 4, 20), desktop: 177, mobile: 230 },
    { date: new Date(2024, 4, 21), desktop: 82, mobile: 140 },
    { date: new Date(2024, 4, 22), desktop: 81, mobile: 120 },
    { date: new Date(2024, 4, 23), desktop: 252, mobile: 290 },
    { date: new Date(2024, 4, 24), desktop: 294, mobile: 220 },
    { date: new Date(2024, 4, 25), desktop: 201, mobile: 250 },
    { date: new Date(2024, 4, 26), desktop: 213, mobile: 170 },
    { date: new Date(2024, 4, 27), desktop: 420, mobile: 460 },
    { date: new Date(2024, 4, 28), desktop: 233, mobile: 190 },
    { date: new Date(2024, 4, 29), desktop: 78, mobile: 130 },
    { date: new Date(2024, 4, 30), desktop: 340, mobile: 280 },
    { date: new Date(2024, 4, 31), desktop: 178, mobile: 230 },
    { date: new Date(2024, 5, 1), desktop: 178, mobile: 200 },
    { date: new Date(2024, 5, 2), desktop: 470, mobile: 410 },
    { date: new Date(2024, 5, 3), desktop: 103, mobile: 160 },
    { date: new Date(2024, 5, 4), desktop: 439, mobile: 380 },
    { date: new Date(2024, 5, 5), desktop: 88, mobile: 140 },
    { date: new Date(2024, 5, 6), desktop: 294, mobile: 250 },
    { date: new Date(2024, 5, 7), desktop: 323, mobile: 370 },
    { date: new Date(2024, 5, 8), desktop: 385, mobile: 320 },
    { date: new Date(2024, 5, 9), desktop: 438, mobile: 480 },
    { date: new Date(2024, 5, 10), desktop: 155, mobile: 200 },
    { date: new Date(2024, 5, 11), desktop: 92, mobile: 150 },
    { date: new Date(2024, 5, 12), desktop: 492, mobile: 420 },
    { date: new Date(2024, 5, 13), desktop: 81, mobile: 130 },
    { date: new Date(2024, 5, 14), desktop: 426, mobile: 380 },
    { date: new Date(2024, 5, 15), desktop: 307, mobile: 350 },
    { date: new Date(2024, 5, 16), desktop: 371, mobile: 310 },
    { date: new Date(2024, 5, 17), desktop: 475, mobile: 520 },
    { date: new Date(2024, 5, 18), desktop: 107, mobile: 170 },
    { date: new Date(2024, 5, 19), desktop: 341, mobile: 290 },
    { date: new Date(2024, 5, 20), desktop: 408, mobile: 450 },
    { date: new Date(2024, 5, 21), desktop: 169, mobile: 210 },
    { date: new Date(2024, 5, 22), desktop: 317, mobile: 270 },
    { date: new Date(2024, 5, 23), desktop: 480, mobile: 530 },
    { date: new Date(2024, 5, 24), desktop: 132, mobile: 180 },
    { date: new Date(2024, 5, 25), desktop: 141, mobile: 190 },
    { date: new Date(2024, 5, 26), desktop: 434, mobile: 380 },
    { date: new Date(2024, 5, 27), desktop: 448, mobile: 490 },
    { date: new Date(2024, 5, 28), desktop: 149, mobile: 200 },
    { date: new Date(2024, 5, 29), desktop: 103, mobile: 160 },
    { date: new Date(2024, 5, 30), desktop: 446, mobile: 400 },
  ];

  const chartConfig = {
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  } satisfies Chart.ChartConfig;

  const ranges = [
    { value: '91', label: 'Last 3 months' },
    { value: '30', label: 'Last 30 days' },
    { value: '7', label: 'Last 7 days' },
  ];

  let days = $state('91');

  const rangeLabel = $derived(ranges.find(({ value }) => value === days)?.label);

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Area Chart - Interactive</Card.Title>
    <Card.Description>Total visitors by device</Card.Description>
    <Card.Action>
      <Select.Root type="single" bind:value={days}>
        <Select.Trigger class="w-40" aria-label="Time range">{rangeLabel}</Select.Trigger>
        <Select.Content>
          {#each ranges as { value, label } (value)}
            <Select.Item {value} {label} />
          {/each}
        </Select.Content>
      </Select.Root>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig} class="aspect-auto h-72 w-full">
      <AreaChart
        data={chartData.slice(-Number(days))}
        x="date"
        axis="x"
        xPadding={[16, 16]}
        seriesLayout="stack"
        legend
        props={{
          area: { fillOpacity: 1, line: false },
          xAxis: { format: formatDate, tickSpacing: 80, ticks: days === '7' ? 7 : undefined },
        }}
        series={[
          { key: 'mobile', ...chartConfig.mobile },
          { key: 'desktop', ...chartConfig.desktop },
        ]}
      >
        {#snippet tooltip()}
          <Chart.Tooltip labelFormatter={formatDate} />
        {/snippet}
      </AreaChart>
    </Chart.Container>
  </Card.Content>
</Card.Root>

<script lang="ts">
	import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
	import { BarChart } from 'layerchart';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Chart from '#lib/components/ui/chart/index.js';

	const data = [
		{ month: 'Jan', desktop: 186, mobile: 80 },
		{ month: 'Feb', desktop: 305, mobile: 200 },
		{ month: 'Mar', desktop: 237, mobile: 120 },
		{ month: 'Apr', desktop: 73, mobile: 190 },
		{ month: 'May', desktop: 209, mobile: 130 },
		{ month: 'Jun', desktop: 264, mobile: 140 }
	];

	const config = {
		desktop: { label: 'Desktop', color: 'var(--chart-1)' },
		mobile: { label: 'Mobile', color: 'var(--chart-2)' }
	} satisfies Chart.ChartConfig;

	const series = Object.entries(config).map(([key, value]) => ({ key, ...value }));
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Visitors</Card.Title>
		<Card.Description>January to June</Card.Description>
		<Card.Action>
			<Badge><TrendingUpIcon data-icon="inline-start" /> 5.2%</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Chart.Container {config} class="aspect-auto h-52 w-full">
			<BarChart {data} x="month" axis="x" seriesLayout="group" {series}>
				{#snippet tooltip()}
					<Chart.Tooltip />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>

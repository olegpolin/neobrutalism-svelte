<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import ChartStyle from './chart-style.svelte';
  import { setChartContext, type ChartConfig } from './chart-utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  const uid = $props.id();

  let {
    ref = $bindable(null),
    id = uid,
    class: className,
    children,
    config,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    config: ChartConfig;
  } = $props();

  const chartId = $derived(`chart-${id || uid.replace(/:/g, '')}`);

  setChartContext({
    get config() {
      return config;
    },
  });
</script>

<div
  bind:this={ref}
  data-chart={chartId}
  data-slot="chart"
  class={cn(
    'flex aspect-video justify-center overflow-visible text-xs',

    // Solid marks with an ink outline
    '[&_.lc-arc-line]:stroke-border [&_.lc-arc-line]:stroke-2 [&_.lc-bar]:stroke-border [&_.lc-bar]:stroke-2',
    '[&_.lc-area-path]:stroke-border [&_.lc-area-path]:stroke-2 [&_.lc-area-path]:opacity-100',
    '[&_.lc-point]:stroke-border [&_.lc-point]:stroke-2',
    '[&_.lc-highlight-point]:stroke-border [&_.lc-highlight-point]:stroke-4 [&_.lc-highlight-point]:opacity-100 [&_.lc-highlight-point]:filter-none',

    // Quiet grid, without the axis ticks, the axis rule and the line through the hovered point
    '[&_.lc-grid_circle]:stroke-foreground/20 [&_.lc-grid_line]:stroke-foreground/20 [&_.lc-grid_path]:stroke-foreground/20',
    '[&_.lc-axis-tick]:stroke-0 [&_.lc-highlight-line]:stroke-0',
    '[&_.lc-rule-x-line:not(.lc-grid-x-rule)]:stroke-0 [&_.lc-rule-y-line:not(.lc-grid-y-rule)]:stroke-0',

    // Legend
    '[&_.lc-legend-swatch-button]:items-center [&_.lc-legend-swatch-button]:gap-1.5',
    '[&_.lc-legend-swatch-group]:items-center [&_.lc-legend-swatch-group]:gap-4',
    '[&_.lc-legend-swatch]:size-3.5 [&_.lc-legend-swatch]:rounded-sm [&_.lc-legend-swatch]:border',

    // Text
    '[&_.lc-text]:text-xs [&_.lc-text-svg]:overflow-visible [&_text]:stroke-transparent',
    '[&_.lc-axis-tick-label]:fill-muted-foreground [&_.lc-axis-tick-label]:font-medium [&_.lc-labels-text:not([fill])]:fill-foreground',

    '[&_.lc-tooltip-rects-g]:fill-transparent',
    '[&_.lc-layout-svg-g]:fill-transparent',
    '[&_.lc-root-container]:w-full',
    className,
  )}
  {...restProps}
>
  <ChartStyle id={chartId} {config} />
  {@render children?.()}
</div>

<script lang="ts">
  const tiles = [
    { tile: 'bg-primary', shape: '-inset-0.5 rounded-tl-full bg-chart-3' },
    { tile: 'bg-card', shape: 'inset-0 m-auto size-24 rounded-full bg-chart-2' },
    { tile: 'bg-chart-5', shape: '-inset-0.5 rounded-br-full bg-card' },
    { tile: 'bg-chart-2', shape: '-inset-0.5 rounded-t-full bg-card' },
    { tile: 'bg-chart-4', shape: '-inset-0.5 rounded-bl-full bg-primary' },
    { tile: 'bg-primary', shape: 'inset-0 m-auto size-16 rotate-45 bg-card' },
    { tile: 'bg-chart-3', shape: '-inset-0.5 rounded-tr-full bg-primary' },
    { tile: 'bg-primary', shape: 'inset-0 m-auto size-16 rounded-full bg-chart-4' },
    { tile: 'bg-card', shape: '-inset-0.5 rounded-b-full bg-chart-3' },
    { tile: 'bg-chart-5', shape: 'inset-0 m-auto size-16 rotate-45 bg-primary' },
    { tile: 'bg-chart-2', shape: '-inset-0.5 rounded-br-full bg-chart-4' },
    { tile: 'bg-card', shape: '-inset-0.5 rounded-tl-full bg-primary' },
  ];
</script>

<div class="hidden grid-cols-3 grid-rows-4 gap-0.5 border-l bg-border md:grid" aria-hidden="true">
  {#each tiles as { tile, shape }, index (index)}
    <div class={['relative overflow-hidden', tile]}>
      <div class={['absolute border', shape]}></div>
    </div>
  {/each}
</div>

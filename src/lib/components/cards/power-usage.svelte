<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';

  const hours = [
    { hour: '6a', usage: 1.2 },
    { hour: '8a', usage: 2.8 },
    { hour: '10a', usage: 3.1 },
    { hour: '12p', usage: 2.4 },
    { hour: '2p', usage: 3.4 },
    { hour: '4p', usage: 2.9 },
    { hour: '6p', usage: 3.8 },
    { hour: '8p', usage: 3.2 },
  ];
  const max = Math.max(...hours.map(({ usage }) => usage));
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Power Usage</Card.Title>
    <Card.Description>Whole Home</Card.Description>
  </Card.Header>
  <Card.Content class="flex flex-col gap-4">
    <div class="flex h-35 gap-2" role="img" aria-label="Power usage by hour">
      {#each hours as { hour, usage } (hour)}
        <div class="flex flex-1 flex-col justify-end gap-1.5">
          <div
            class="rounded-t-md border bg-chart-5"
            style:height="calc((100% - 1.5rem) * {usage / max})"
          ></div>
          <span class="text-center text-xs text-muted-foreground">{hour}</span>
        </div>
      {/each}
    </div>
    <Separator />
    <div class="grid grid-cols-2 gap-4">
      <div>
        <p class="text-muted-foreground">Currently Using</p>
        <p class="text-lg font-bold tabular-nums">3.4 kW</p>
      </div>
      <div>
        <p class="text-muted-foreground">Solar Gen</p>
        <p class="text-lg font-bold tabular-nums">+1.2 kW</p>
      </div>
    </div>
  </Card.Content>
</Card.Root>

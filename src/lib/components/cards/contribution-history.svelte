<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  const months = [
    { month: 'Dec', amount: 800, color: 'var(--chart-1)' },
    { month: 'Jan', amount: 1100, color: 'var(--chart-2)' },
    { month: 'Feb', amount: 900, color: 'var(--chart-3)' },
    { month: 'Mar', amount: 1300, color: 'var(--chart-4)' },
    { month: 'Apr', amount: 750, color: 'var(--chart-5)' },
  ];
  const max = Math.max(...months.map(({ amount }) => amount));

  const plans = [
    { label: 'Upcoming', value: 'May', note: 'Scheduled' },
    { label: 'Savings Plan', value: 'Accelerated', note: 'Recurring' },
  ];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Contribution History</Card.Title>
    <Card.Description>Last 5 months of activity</Card.Description>
  </Card.Header>
  <Card.Content class="flex flex-col gap-5">
    <div class="flex h-50 gap-3" role="img" aria-label="Contributions from December to April">
      {#each months as { month, amount, color } (month)}
        <div class="flex flex-1 flex-col justify-end gap-2">
          <div
            class="rounded-lg border"
            style:height="calc((100% - 1.5rem) * {amount / max})"
            style:background={color}
          ></div>
          <span class="text-center text-xs text-muted-foreground">{month}</span>
        </div>
      {/each}
    </div>
    <div class="grid grid-cols-2 gap-3">
      {#each plans as { label, value, note } (label)}
        <Item.Root variant="muted">
          <Item.Content>
            <Item.Description class="text-xs tracking-wider uppercase">{label}</Item.Description>
            <span class="text-base font-bold">{value}</span>
            <Item.Description>{note}</Item.Description>
          </Item.Content>
        </Item.Root>
      {/each}
    </div>
  </Card.Content>
  <Card.Footer>
    <Button class="w-full">View Full Report</Button>
  </Card.Footer>
</Card.Root>

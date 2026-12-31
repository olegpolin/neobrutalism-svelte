<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  // Dividends per quarter, in percent of the best one.
  const holdings = [
    { name: 'Vanguard', shares: 450, quarters: [58, 64, 60, 100] },
    { name: 'S&P 500 VOO', shares: 112, quarters: [56, 66, 100, 68] },
    { name: 'Apple AAPL', shares: 85, quarters: [50, 58, 100, 75] },
    { name: 'Realty Income', shares: 320, quarters: [67, 72, 78, 100] },
  ];
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Q2 Dividend Income</Card.Title>
    <Card.Description>Quarterly dividend payouts across your portfolio holdings.</Card.Description>
    <Card.Action>
      <Button variant="ghost" size="icon-sm" aria-label="Dismiss dividend income"><XIcon /></Button>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <Item.Group>
      {#each holdings as { name, shares, quarters } (name)}
        <Item.Root variant="muted">
          <Item.Content>
            <Item.Title>{name}</Item.Title>
            <Item.Description>{shares} Shares</Item.Description>
          </Item.Content>
          <div class="flex h-9 w-24 items-end gap-1" role="img" aria-label="Dividends by quarter">
            {#each quarters as height, i (i)}
              <div class="flex-1 rounded-t-sm border bg-chart-2" style:height="{height}%"></div>
            {/each}
          </div>
        </Item.Root>
      {/each}
    </Item.Group>
  </Card.Content>
</Card.Root>

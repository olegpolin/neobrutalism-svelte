<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Description>Claimable Balance</Card.Description>
    <Card.Title class="text-4xl tabular-nums">1,211.29</Card.Title>
    <Badge variant="outline">
      <span class="size-2.5 rounded-full border bg-primary"></span>
      Pending Setup
    </Badge>
  </Card.Header>
  <Card.Content>
    <Item.Root variant="muted">
      <Item.Content class="gap-3">
        <div class="flex justify-between">
          <span class="text-muted-foreground">Net Royalties</span>
          <span class="tabular-nums">1,248.75</span>
        </div>
        <div class="flex justify-between">
          <span class="text-muted-foreground">Processing Fee</span>
          <span class="tabular-nums">-37.46</span>
        </div>
        <Separator />
        <div class="flex justify-between">
          <span class="text-muted-foreground">Total Ready to Claim</span>
          <span class="font-bold tabular-nums">1,211.29 USD</span>
        </div>
      </Item.Content>
    </Item.Root>
  </Card.Content>
  <Card.Footer>
    <Card.Description>
      Once your bank is connected, balances over $10.00 are automatically eligible for monthly
      distribution on the 15th of each month.
    </Card.Description>
  </Card.Footer>
</Card.Root>

<script lang="ts">
  import TrendingDownIcon from '@lucide/svelte/icons/trending-down';
  import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const stats = [
    { label: 'Revenue', value: '$1,250.00', change: 12.5, note: 'Up from last month' },
    { label: 'Customers', value: '1,234', change: -20, note: 'Sign-ups need attention' },
    { label: 'Accounts', value: '45,678', change: 8.2, note: 'More people stay longer' },
    { label: 'Growth', value: '4.5%', change: 1.3, note: 'On track for this year' },
  ];
</script>

<div class="grid gap-6 @md/main:grid-cols-2 @4xl/main:grid-cols-4">
  {#each stats as { label, value, change, note } (label)}
    <Card.Root>
      <Card.Header>
        <Card.Description>{label}</Card.Description>
        <Card.Title class="col-span-full text-3xl tabular-nums">{value}</Card.Title>
        <Card.Action class="row-span-1">
          <Badge variant={change > 0 ? 'default' : 'destructive'}>
            {#if change > 0}<TrendingUpIcon />{:else}<TrendingDownIcon />{/if}
            {Math.abs(change)}%
          </Badge>
        </Card.Action>
      </Card.Header>
      <Card.Footer class="py-3">{note}</Card.Footer>
    </Card.Root>
  {/each}
</div>

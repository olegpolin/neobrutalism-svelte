<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root class="pb-0">
  <Card.Header>
    <Card.Title>Analytics</Card.Title>
    <Card.Description>418.2K Visitors <Badge>+10%</Badge></Card.Description>
    <Card.Action><Button variant="outline" size="sm">View Analytics</Button></Card.Action>
  </Card.Header>
  <svg
    viewBox="0 0 100 50"
    preserveAspectRatio="none"
    class="h-32 w-full"
    role="img"
    aria-label="Visitor trend"
  >
    <path
      d="M-1 16 18 4 36 10 54 34 72 14 101 13V52H-1Z"
      class="fill-chart-2 stroke-border"
      stroke-width="2"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</Card.Root>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';

  // Only looks like a QR code. Each row is a string of light and dark cells.
  const rows = [
    '111111100101101111111',
    '100000101001001000001',
    '101110101111101011101',
    '101110100100001011101',
    '101110101010101011101',
    '100000100111001000001',
    '111111101010101111111',
    '000000001101000000000',
    '101011111001111010110',
    '010100001110010101001',
    '111010111011101111010',
    '001101000101000010101',
    '110111101111010111011',
    '000000001001010001010',
    '111111101101111101001',
    '100000100010001001111',
    '101110101011101110100',
    '101110100110100010011',
    '101110101000111101110',
    '100000101101000011001',
    '111111101011101101111',
  ];
  const path = rows
    .flatMap((row, y) => [...row].map((cell, x) => (cell === '1' ? `M${x} ${y}h1v1h-1z` : '')))
    .join('');
</script>

<Card.Root>
  <Card.Content class="flex justify-center pt-6">
    <div class="rounded-xl border bg-white p-4 text-black shadow-md">
      <svg viewBox="0 0 21 21" class="size-40" role="img" aria-label="Example QR code">
        <path d={path} fill="currentColor" shape-rendering="crispEdges" />
      </svg>
    </div>
  </Card.Content>
  <Card.Header class="text-center">
    <Card.Title>Scan to connect your mobile device</Card.Title>
    <Card.Description class="text-balance">
      Open the Ledger mobile app and scan this code to link your device.
    </Card.Description>
  </Card.Header>
</Card.Root>

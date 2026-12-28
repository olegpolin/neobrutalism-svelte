<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Progress } from '#lib/components/ui/progress/index.js';
  import * as Select from '#lib/components/ui/select/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';

  const currencies = [
    { value: 'usd', label: 'USD — United States Dollar' },
    { value: 'eur', label: 'EUR — Euro' },
    { value: 'gbp', label: 'GBP — British Pound' },
    { value: 'jpy', label: 'JPY — Japanese Yen' },
  ];
  let currency = $state('usd');
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Payout Threshold</Card.Title>
    <Card.Description>
      Set the minimum balance required before a payout is triggered.
    </Card.Description>
    <Card.Action>
      <Button variant="ghost" size="icon-sm" aria-label="Dismiss payout threshold">
        <XIcon />
      </Button>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <Field.Group>
      <Field.Field>
        <Field.Label for="preferred-currency">Preferred Currency</Field.Label>
        <Select.Root type="single" bind:value={currency}>
          <Select.Trigger id="preferred-currency" class="w-full">
            {currencies.find(({ value }) => value === currency)?.label}
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              {#each currencies as { value, label } (value)}
                <Select.Item {value} {label} />
              {/each}
            </Select.Group>
          </Select.Content>
        </Select.Root>
      </Field.Field>
      <Field.Field>
        <div class="flex items-baseline justify-between">
          <Field.Title>Minimum Payout Amount</Field.Title>
          <span class="text-2xl font-bold tabular-nums">$2,500.00</span>
        </div>
        <Progress value={25} aria-label="Minimum payout amount" />
        <Field.Description class="flex justify-between">
          <span>$50 (MIN)</span> <span>$10,000 (MAX)</span>
        </Field.Description>
      </Field.Field>
      <Field.Field>
        <Field.Label for="payout-notes">Notes</Field.Label>
        <Textarea
          id="payout-notes"
          class="min-h-25"
          placeholder="Add any notes for this payout configuration..."
        />
      </Field.Field>
    </Field.Group>
  </Card.Content>
  <Card.Footer>
    <Button class="w-full">Save Threshold</Button>
  </Card.Footer>
</Card.Root>

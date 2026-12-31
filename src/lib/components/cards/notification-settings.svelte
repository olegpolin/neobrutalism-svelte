<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';

  const alerts = $state([
    {
      id: 'transactions',
      label: 'Transaction alerts',
      description: 'Deposits, withdrawals, and transfers.',
      checked: true,
    },
    {
      id: 'security',
      label: 'Security alerts',
      description: 'Login attempts and account changes.',
      checked: true,
    },
    {
      id: 'goals',
      label: 'Goal milestones',
      description: 'Updates at 25%, 50%, 75%, and 100%.',
      checked: false,
    },
    {
      id: 'market',
      label: 'Market updates',
      description: 'Daily portfolio summary and price alerts.',
      checked: false,
    },
  ]);
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Notifications</Card.Title>
    <Card.Description>Choose which email and push alerts you want to receive.</Card.Description>
  </Card.Header>
  <Card.Content>
    <Field.Group>
      {#each alerts as alert (alert.id)}
        <Field.Field orientation="horizontal">
          <Checkbox id="notify-{alert.id}" bind:checked={alert.checked} />
          <Field.Content>
            <Field.Label for="notify-{alert.id}">{alert.label}</Field.Label>
            <Field.Description>{alert.description}</Field.Description>
          </Field.Content>
        </Field.Field>
      {/each}
    </Field.Group>
  </Card.Content>
  <Card.Footer>
    <Button class="w-full">Save Preferences</Button>
  </Card.Footer>
</Card.Root>

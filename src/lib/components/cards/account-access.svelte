<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import CircleExclamationPointIcon from '@lucide/svelte/icons/circle-exclamation-point';
  import LockKeyholeIcon from '@lucide/svelte/icons/lock-keyhole';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Account Access</Card.Title>
    <Card.Description>Update your credentials or re-authenticate.</Card.Description>
  </Card.Header>
  <Card.Content>
    <Field.Group>
      <Field.Field>
        <Field.Label for="email-address">Email Address</Field.Label>
        <Input id="email-address" type="email" placeholder="artist@studio.inc" />
      </Field.Field>
      <Field.Field>
        <div class="flex items-center justify-between">
          <Field.Label for="current-password">Current Password</Field.Label>
          <Button variant="link" size="xs" class="px-0 tracking-wider uppercase">Forgot?</Button>
        </div>
        <Input id="current-password" type="password" placeholder="••••••••••••••••" />
      </Field.Field>
    </Field.Group>
  </Card.Content>
  <Card.Footer class="flex-col gap-4">
    <Button class="w-full"><LockKeyholeIcon data-icon="inline-start" /> Update Security</Button>
    <Item.Root variant="outline">
      <Item.Media variant="icon">
        <CircleExclamationPointIcon class="text-destructive" />
      </Item.Media>
      <Item.Content>
        <Item.Title>Danger Zone</Item.Title>
        <Item.Description class="line-clamp-1">Archive account and remove catalog</Item.Description>
      </Item.Content>
      <ArrowRightIcon class="size-4" />
    </Item.Root>
  </Card.Footer>
</Card.Root>

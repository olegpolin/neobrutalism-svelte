<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  const items = [
    {
      icon: SettingsIcon,
      title: 'Change transfer limit',
      description: 'Adjust how much you can send from your balance.',
    },
    {
      icon: CalendarIcon,
      title: 'Scheduled transfers',
      description: 'Set up a transfer to send at a later date.',
    },
    {
      icon: RefreshCwIcon,
      title: 'Recurring card payments',
      description: 'Manage your repeated card transactions.',
    },
  ];
</script>

<Card.Root>
  <Card.Header>
    <Breadcrumb.Root>
      <Breadcrumb.List>
        <Breadcrumb.Item><Breadcrumb.Link href="/">Home</Breadcrumb.Link></Breadcrumb.Item>
        <Breadcrumb.Separator />
        <Breadcrumb.Item>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Button {...props} variant="ghost" size="icon-sm" aria-label="Account options">
                  <Breadcrumb.Ellipsis />
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="start">
              <DropdownMenu.Item>Profile</DropdownMenu.Item>
              <DropdownMenu.Item>Statements</DropdownMenu.Item>
              <DropdownMenu.Item>Documents</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Breadcrumb.Item>
        <Breadcrumb.Separator />
        <Breadcrumb.Item><Breadcrumb.Page>Payments</Breadcrumb.Page></Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  </Card.Header>
  <Card.Content>
    <Item.Group>
      {#each items as { icon: Icon, title, description } (title)}
        <Item.Root variant="muted">
          <Item.Media variant="icon"><Icon /></Item.Media>
          <Item.Content>
            <Item.Title>{title}</Item.Title>
            <Item.Description>{description}</Item.Description>
          </Item.Content>
          <ArrowRightIcon class="size-4" />
        </Item.Root>
      {/each}
    </Item.Group>
  </Card.Content>
</Card.Root>

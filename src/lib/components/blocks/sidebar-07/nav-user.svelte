<script lang="ts">
  import BadgeCheckIcon from '@lucide/svelte/icons/badge-check';
  import BellIcon from '@lucide/svelte/icons/bell';
  import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
  import CreditCardIcon from '@lucide/svelte/icons/credit-card';
  import LogOutIcon from '@lucide/svelte/icons/log-out';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.Menu>
  <Sidebar.MenuItem>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton {...props} size="lg" class="data-open:bg-sidebar-accent">
            <Avatar.Root class="size-8">
              <Avatar.Fallback>MT</Avatar.Fallback>
            </Avatar.Root>
            <div class="grid flex-1 leading-tight">
              <span class="truncate font-bold">Mia Torres</span>
              <span class="truncate text-xs">mia@example.com</span>
            </div>
            <ChevronsUpDownIcon />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content class="min-w-56" side={sidebar.isMobile ? 'top' : 'right'} align="end">
        <DropdownMenu.Label>mia@example.com</DropdownMenu.Label>
        <DropdownMenu.Item><BadgeCheckIcon /> Account</DropdownMenu.Item>
        <DropdownMenu.Item><CreditCardIcon /> Billing</DropdownMenu.Item>
        <DropdownMenu.Item><BellIcon /> Notifications</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item><LogOutIcon /> Log out</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>

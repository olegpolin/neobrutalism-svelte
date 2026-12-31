<script lang="ts">
  import ChartColumnIcon from '@lucide/svelte/icons/chart-column';
  import CircleHelpIcon from '@lucide/svelte/icons/circle-question-mark';
  import DatabaseIcon from '@lucide/svelte/icons/database';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import FolderIcon from '@lucide/svelte/icons/folder';
  import GalleryVerticalEndIcon from '@lucide/svelte/icons/gallery-vertical-end';
  import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import UsersIcon from '@lucide/svelte/icons/users';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import NavUser from './nav-user.svelte';

  const groups = [
    {
      label: 'Home',
      items: [
        { title: 'Dashboard', icon: LayoutDashboardIcon, isActive: true },
        { title: 'Analytics', icon: ChartColumnIcon },
        { title: 'Projects', icon: FolderIcon, badge: 8 },
        { title: 'Team', icon: UsersIcon },
      ],
    },
    {
      label: 'Documents',
      items: [
        { title: 'Data library', icon: DatabaseIcon },
        { title: 'Reports', icon: FileTextIcon },
      ],
    },
    {
      label: 'Support',
      items: [
        { title: 'Settings', icon: SettingsIcon },
        { title: 'Get help', icon: CircleHelpIcon },
      ],
    },
  ];
</script>

<Sidebar.Root variant="inset">
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="lg">
          {#snippet child({ props })}
            <a href="#top" {...props}>
              <div
                class="flex size-8 items-center justify-center rounded-md border bg-primary text-primary-foreground"
              >
                <GalleryVerticalEndIcon />
              </div>
              <span class="text-lg font-bold">Acme Inc.</span>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    {#each groups as { label, items } (label)}
      <Sidebar.Group class="last:mt-auto">
        <Sidebar.GroupLabel>{label}</Sidebar.GroupLabel>
        <Sidebar.Menu>
          {#each items as { title, icon: Icon, isActive, badge } (title)}
            <Sidebar.MenuItem>
              <Sidebar.MenuButton {isActive}>
                {#snippet child({ props })}
                  <a href="#top" {...props} aria-current={isActive ? 'page' : undefined}>
                    <Icon />
                    <span>{title}</span>
                  </a>
                {/snippet}
              </Sidebar.MenuButton>
              {#if badge}
                <Sidebar.MenuBadge>{badge}</Sidebar.MenuBadge>
              {/if}
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    {/each}
  </Sidebar.Content>
  <Sidebar.Footer>
    <NavUser />
  </Sidebar.Footer>
</Sidebar.Root>

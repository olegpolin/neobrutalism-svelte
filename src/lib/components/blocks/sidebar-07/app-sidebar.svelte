<script lang="ts">
  import BookOpenIcon from '@lucide/svelte/icons/book-open';
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import FolderIcon from '@lucide/svelte/icons/folder';
  import ForwardIcon from '@lucide/svelte/icons/forward';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
  import MapIcon from '@lucide/svelte/icons/map';
  import PackageIcon from '@lucide/svelte/icons/package';
  import SettingsIcon from '@lucide/svelte/icons/settings-2';
  import TrashIcon from '@lucide/svelte/icons/trash-2';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import NavUser from './nav-user.svelte';
  import TeamSwitcher from './team-switcher.svelte';

  const sections = [
    { title: 'Overview', icon: LayoutDashboardIcon, items: ['History', 'Starred', 'Reports'] },
    { title: 'Products', icon: PackageIcon, items: ['Catalog', 'Inventory', 'Discounts'] },
    {
      title: 'Documentation',
      icon: BookOpenIcon,
      items: ['Introduction', 'Tutorials', 'Changelog'],
    },
    { title: 'Settings', icon: SettingsIcon, items: ['General', 'Team', 'Billing', 'Limits'] },
  ];

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon },
    { name: 'Sales & Marketing', icon: ChartPieIcon },
    { name: 'Travel', icon: MapIcon },
  ];

  const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.Root collapsible="icon">
  <Sidebar.Header>
    <TeamSwitcher />
  </Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
      <Sidebar.Menu>
        {#each sections as { title, icon: Icon, items }, index (title)}
          <Collapsible.Root open={index === 0} class="group/collapsible">
            {#snippet child({ props })}
              <Sidebar.MenuItem {...props}>
                <Collapsible.Trigger>
                  {#snippet child({ props })}
                    <Sidebar.MenuButton {...props} tooltipContent={title}>
                      <Icon />
                      <span>{title}</span>
                      <ChevronRightIcon
                        class="ms-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                      />
                    </Sidebar.MenuButton>
                  {/snippet}
                </Collapsible.Trigger>
                <Collapsible.Content>
                  <Sidebar.MenuSub>
                    {#each items as item (item)}
                      <Sidebar.MenuSubItem>
                        <Sidebar.MenuSubButton href="#top" isActive={item === 'History'}>
                          {item}
                        </Sidebar.MenuSubButton>
                      </Sidebar.MenuSubItem>
                    {/each}
                  </Sidebar.MenuSub>
                </Collapsible.Content>
              </Sidebar.MenuItem>
            {/snippet}
          </Collapsible.Root>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
    <Sidebar.Group class="group-data-[collapsible=icon]:hidden">
      <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
      <Sidebar.Menu>
        {#each projects as { name, icon: Icon } (name)}
          <Sidebar.MenuItem>
            <Sidebar.MenuButton>
              {#snippet child({ props })}
                <a href="#top" {...props}>
                  <Icon />
                  <span>{name}</span>
                </a>
              {/snippet}
            </Sidebar.MenuButton>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                {#snippet child({ props })}
                  <Sidebar.MenuAction {...props} showOnHover aria-label="{name} actions">
                    <EllipsisIcon />
                  </Sidebar.MenuAction>
                {/snippet}
              </DropdownMenu.Trigger>
              <DropdownMenu.Content
                class="w-48"
                side={sidebar.isMobile ? 'bottom' : 'right'}
                align={sidebar.isMobile ? 'end' : 'start'}
              >
                <DropdownMenu.Item><FolderIcon /> View project</DropdownMenu.Item>
                <DropdownMenu.Item><ForwardIcon /> Share project</DropdownMenu.Item>
                <DropdownMenu.Separator />
                <DropdownMenu.Item variant="destructive">
                  <TrashIcon /> Delete project
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Sidebar.MenuItem>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
  </Sidebar.Content>
  <Sidebar.Footer>
    <NavUser />
  </Sidebar.Footer>
  <Sidebar.Rail />
</Sidebar.Root>

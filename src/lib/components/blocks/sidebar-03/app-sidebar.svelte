<script lang="ts">
  import GalleryVerticalEndIcon from '@lucide/svelte/icons/gallery-vertical-end';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sections = [
    { title: 'Getting Started', items: ['Installation', 'Project Structure'] },
    {
      title: 'Build Your Application',
      items: [
        'Routing',
        'Data Fetching',
        'Rendering',
        'Caching',
        'Styling',
        'Testing',
        'Deploying',
      ],
    },
    { title: 'API Reference', items: ['Components', 'File Conventions', 'Functions', 'CLI'] },
    { title: 'Architecture', items: ['Accessibility', 'Fast Refresh', 'Supported Browsers'] },
    { title: 'Community', items: ['Contribution Guide'] },
  ];
</script>

<Sidebar.Root>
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
              <div class="grid leading-tight">
                <span class="font-bold">Documentation</span>
                <span class="text-xs">v1.0.0</span>
              </div>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.Menu>
        {#each sections as { title, items } (title)}
          <Sidebar.MenuItem>
            <Sidebar.MenuButton class="font-bold">
              {#snippet child({ props })}
                <a href="#top" {...props}>{title}</a>
              {/snippet}
            </Sidebar.MenuButton>
            <Sidebar.MenuSub>
              {#each items as item (item)}
                <Sidebar.MenuSubItem>
                  <Sidebar.MenuSubButton href="#top" isActive={item === 'Data Fetching'}>
                    {item}
                  </Sidebar.MenuSubButton>
                </Sidebar.MenuSubItem>
              {/each}
            </Sidebar.MenuSub>
          </Sidebar.MenuItem>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
  </Sidebar.Content>
  <Sidebar.Rail />
</Sidebar.Root>

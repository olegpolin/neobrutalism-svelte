<script lang="ts">
  import AudioWaveformIcon from '@lucide/svelte/icons/audio-waveform';
  import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
  import CommandIcon from '@lucide/svelte/icons/command';
  import GalleryVerticalEndIcon from '@lucide/svelte/icons/gallery-vertical-end';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const teams = [
    { name: 'Acme Inc.', plan: 'Enterprise', logo: GalleryVerticalEndIcon },
    { name: 'Acme Corp.', plan: 'Startup', logo: AudioWaveformIcon },
    { name: 'Evil Corp.', plan: 'Free', logo: CommandIcon },
  ];

  let active = $state.raw(teams[0]);

  const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.Menu>
  <Sidebar.MenuItem>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton {...props} size="lg" class="data-open:bg-sidebar-accent">
            <div
              class="flex size-8 shrink-0 items-center justify-center rounded-md border bg-primary text-primary-foreground"
            >
              <active.logo />
            </div>
            <div class="grid flex-1 leading-tight">
              <span class="truncate font-bold">{active.name}</span>
              <span class="truncate text-xs">{active.plan}</span>
            </div>
            <ChevronsUpDownIcon />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content class="min-w-56" side={sidebar.isMobile ? 'bottom' : 'right'}>
        <DropdownMenu.Label>Teams</DropdownMenu.Label>
        {#each teams as team (team.name)}
          <DropdownMenu.Item class="gap-2" onSelect={() => (active = team)}>
            <div class="rounded-sm border bg-card p-1 text-card-foreground"><team.logo /></div>
            {team.name}
          </DropdownMenu.Item>
        {/each}
        <DropdownMenu.Separator />
        <DropdownMenu.Item class="gap-2">
          <div class="rounded-sm border bg-card p-1 text-card-foreground"><PlusIcon /></div>
          Add team
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>

<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import type { Conversation } from './conversations.js';

  let {
    conversations,
    activeId = $bindable(),
  }: { conversations: Conversation[]; activeId: string } = $props();

  let search = $state('');

  const sidebar = Sidebar.useSidebar();
  const results = $derived(
    conversations.filter(({ name }) => name.toLowerCase().includes(search.trim().toLowerCase())),
  );

  function open(conversation: Conversation) {
    conversation.unread = 0;
    activeId = conversation.id;
    sidebar.setOpenMobile(false);
  }
</script>

<Sidebar.Root collapsible="icon">
  <Sidebar.Header class="gap-3 p-3 group-data-[collapsible=icon]:hidden">
    <h2 class="text-lg font-bold">Messages</h2>
    <Sidebar.Input bind:value={search} type="search" placeholder="Search" aria-label="Search" />
  </Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.Menu>
        {#each results as conversation (conversation.id)}
          {const { id, name, initials, online, unread, messages } = $derived(conversation)}
          <Sidebar.MenuItem>
            <Sidebar.MenuButton
              size="lg"
              isActive={id === activeId}
              tooltipContent={name}
              aria-current={id === activeId ? 'true' : undefined}
              onclick={() => open(conversation)}
            >
              <Avatar.Root class="size-8">
                <Avatar.Fallback>{initials}</Avatar.Fallback>
                {#if online}<Avatar.Badge class="-right-0.5 -bottom-0.5 size-3! bg-chart-5" />{/if}
              </Avatar.Root>
              <div class="grid flex-1 leading-tight">
                <span class="truncate font-bold">{name}</span>
                <span class="truncate text-xs">{messages.at(-1)?.text}</span>
              </div>
              {#if unread}
                <Badge>{unread}<span class="sr-only">unread</span></Badge>
              {/if}
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
        {:else}
          <p class="p-2 text-sm text-muted-foreground">Nobody found.</p>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
  </Sidebar.Content>
</Sidebar.Root>

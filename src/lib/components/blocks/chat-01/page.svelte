<script lang="ts">
  import ChatSidebar from '#lib/components/blocks/chat-01/chat-sidebar.svelte';
  import ChatThread from '#lib/components/blocks/chat-01/chat-thread.svelte';
  import { samples } from '#lib/components/blocks/chat-01/conversations.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const conversations = $state(samples);
  let activeId = $state(samples[0].id);

  const active = $derived(conversations.find(({ id }) => id === activeId)!);
</script>

<Sidebar.Provider class="h-svh">
  <ChatSidebar {conversations} bind:activeId />
  <Sidebar.Inset class="min-w-0">
    {#key activeId}
      <ChatThread conversation={active} />
    {/key}
  </Sidebar.Inset>
</Sidebar.Provider>

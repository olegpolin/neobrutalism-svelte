<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import CornerDownLeftIcon from '@lucide/svelte/icons/corner-down-left';
  import { docsNav, mainNav } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Command from '#lib/components/ui/command/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Kbd } from '#lib/components/ui/kbd/index.js';

  let open = $state(false);

  function onkeydown(e: KeyboardEvent) {
    const isTyping = (e.target as Element).closest('input, textarea, select, [contenteditable]');
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isTyping)) {
      e.preventDefault();
      open = !open;
    }
  }
</script>

<svelte:window {onkeydown} />

<Dialog.Root bind:open>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="outline"
        class="hidden justify-start text-muted-foreground md:flex md:w-48 xl:w-64"
      >
        Search documentation...
      </Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content showCloseButton={false} class="gap-0 p-0">
    <Dialog.Header class="sr-only">
      <Dialog.Title>Search documentation</Dialog.Title>
      <Dialog.Description>Search for a page to open.</Dialog.Description>
    </Dialog.Header>
    <Command.Root>
      <Command.Input placeholder="Search documentation..." />
      <Command.List class="min-h-80">
        <Command.Empty>No results found.</Command.Empty>
        {#each [{ title: 'Pages', items: mainNav }, ...docsNav] as group (group.title)}
          <Command.Group heading={group.title}>
            {#each group.items as item (item.href)}
              <Command.LinkItem href={item.href} value={item.title} onSelect={() => (open = false)}>
                <ArrowRightIcon />
                {item.title}
              </Command.LinkItem>
            {/each}
          </Command.Group>
        {/each}
      </Command.List>
    </Command.Root>
    <Dialog.Footer class="m-0 flex-row items-center justify-start p-3 text-sm sm:justify-start">
      <Kbd><CornerDownLeftIcon /></Kbd>
      Go to page
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>

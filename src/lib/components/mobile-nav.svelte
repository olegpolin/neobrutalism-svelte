<script lang="ts">
  import EqualIcon from '@lucide/svelte/icons/equal';
  import XIcon from '@lucide/svelte/icons/x';
  import { page } from '$app/state';
  import { docsNav, mainNav } from '#lib/navigation.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  let open = $state(false);
</script>

<!-- The menu is hidden on large screens, but would still block scrolling. -->
<svelte:window onresize={() => innerWidth >= 1024 && (open = false)} />

<Popover.Root bind:open>
  <Popover.Trigger
    class={[
      buttonVariants({ variant: 'ghost' }),
      'gap-1 px-0 text-lg hover:border-transparent hover:bg-transparent aria-expanded:border-transparent aria-expanded:bg-transparent lg:hidden',
    ]}
  >
    {#if open}<XIcon class="-ml-1.5 size-7" />{:else}<EqualIcon class="-ml-1.5 size-7" />{/if}
    Menu
  </Popover.Trigger>
  <Popover.Content
    align="start"
    sideOffset={16}
    collisionPadding={0}
    preventScroll
    aria-label="Menu"
    class="no-scrollbar h-(--bits-popover-content-available-height) w-(--bits-popover-content-available-width) gap-8 overflow-y-auto rounded-none border-0 bg-background p-6 shadow-none"
  >
    {#each [{ title: 'Pages', items: mainNav }, ...docsNav] as group (group.title)}
      <div class="flex flex-col gap-3">
        <p class="text-sm font-medium text-muted-foreground">{group.title}</p>
        {#each group.items as item (item.href)}
          <a
            href={item.href}
            aria-current={item.href === page.url.pathname ? 'page' : undefined}
            class="w-fit text-2xl font-bold aria-[current]:-mx-2 aria-[current]:rounded-lg aria-[current]:border aria-[current]:bg-primary aria-[current]:px-2 aria-[current]:text-primary-foreground"
            onclick={() => (open = false)}
          >
            {item.title}
          </a>
        {/each}
      </div>
    {/each}
  </Popover.Content>
</Popover.Root>

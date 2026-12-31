<script lang="ts">
  import PaletteIcon from '@lucide/svelte/icons/palette';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import ThemeSwatches from '#lib/components/theme-swatches.svelte';

  let open = $state(false);
</script>

<Popover.Root bind:open>
  <Popover.Trigger class={buttonVariants({ size: 'icon' })} aria-label="Change color">
    <PaletteIcon />
  </Popover.Trigger>
  <Popover.Content align="end" sideOffset={16} class="w-auto">
    <Popover.Header>
      <Popover.Title>Color</Popover.Title>
    </Popover.Header>
    <ThemeSwatches />
    <a
      href="/themes"
      class="text-sm underline decoration-2 underline-offset-4"
      onclick={() => (open = false)}
    >
      Customize theme
    </a>
  </Popover.Content>
</Popover.Root>

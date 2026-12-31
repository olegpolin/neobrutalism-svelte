<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import { setTheme, theme } from 'mode-watcher';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { parseTheme, themeName, themes } from '#lib/themes.js';

  const current = $derived(parseTheme(theme.current));
</script>

<div class="flex flex-col gap-3">
  <ToggleGroup.Root
    type="single"
    variant="outline"
    class="w-full"
    aria-label="Color mode"
    bind:value={
      () => current.color && (current.isDuotone ? 'duotone' : 'monochromatic'),
      (value) => value && setTheme(themeName(current.color, value === 'duotone'))
    }
  >
    <ToggleGroup.Item value="monochromatic" class="flex-1">Monochromatic</ToggleGroup.Item>
    <ToggleGroup.Item value="duotone" class="flex-1">Duotone</ToggleGroup.Item>
  </ToggleGroup.Root>
  <div role="group" aria-label="Color" class="grid grid-cols-6 gap-2">
    {#each themes as color (color)}
      <button
        type="button"
        data-theme={themeName(color, current.isDuotone)}
        title={color}
        aria-label={color}
        aria-pressed={current.color === color}
        class="flex size-9 items-center justify-center rounded-lg border bg-linear-to-br from-primary from-50% to-background to-50% text-primary-foreground transition-[translate,box-shadow] duration-100 hover:-translate-0.5 hover:shadow-sm active:translate-0 active:shadow-none"
        onclick={() => setTheme(themeName(color, current.isDuotone))}
      >
        {#if current.color === color}<CheckIcon class="size-4 stroke-3" />{/if}
      </button>
    {/each}
  </div>
</div>

<script lang="ts">
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';

  function onkeydown(e: KeyboardEvent) {
    if (e.key?.toLowerCase() !== 'd' || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    // Ignore typing in fields and type-to-select in menus.
    if (
      (e.target as Element).closest(
        'input, textarea, select, [contenteditable], [role=menu], [role=combobox]',
      )
    )
      return;
    toggleMode();
  }
</script>

<svelte:window {onkeydown} />

<Button
  variant="ghost"
  size="icon"
  title="Toggle dark mode (D)"
  aria-label="Toggle dark mode"
  aria-keyshortcuts="d"
  onclick={toggleMode}
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="size-4.5"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3v18m0-12 4.65-4.65M12 14.3l7.37-7.37M12 19.6l8.85-8.85" />
  </svg>
</Button>

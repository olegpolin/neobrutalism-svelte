<script lang="ts">
	import CheckIcon from '@lucide/svelte/icons/check';
	import { setTheme, theme } from 'mode-watcher';
	import { themes } from '#lib/themes.js';
</script>

<div role="group" aria-label="Color" class="grid grid-cols-6 gap-2">
	{#each themes as name (name)}
		<button
			type="button"
			data-theme={name}
			title={name}
			aria-label={name}
			aria-pressed={theme.current === name}
			class="flex size-9 items-center justify-center rounded-lg border bg-primary text-primary-foreground transition-[translate,box-shadow] duration-100 hover:-translate-0.5 hover:shadow-sm active:translate-0 active:shadow-none"
			onclick={() => setTheme(name)}
		>
			{#if theme.current === name}<CheckIcon class="size-4 stroke-3" />{/if}
		</button>
	{/each}
</div>

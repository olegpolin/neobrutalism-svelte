<script lang="ts">
	import CheckIcon from '@lucide/svelte/icons/check';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import { Button } from '#lib/components/ui/button/index.js';

	let { text }: { text: string } = $props();

	let copied = $state(false);

	async function copy() {
		await navigator.clipboard.writeText(text);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<Button
	variant="outline"
	size="icon-xs"
	class="absolute top-2.5 right-3 shadow-none"
	aria-label={copied ? 'Copied' : 'Copy'}
	onclick={copy}
>
	{#if copied}<CheckIcon />{:else}<CopyIcon />{/if}
</Button>

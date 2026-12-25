<script lang="ts" module>
	const runners = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bun x' };

	// Shared, so the choice is kept while navigating.
	let packageManager = $state('npm');
</script>

<script lang="ts">
	import CopyButton from '#lib/components/copy-button.svelte';
	import { siteConfig } from '#lib/config.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';

	let { name }: { name: string } = $props();

	const args = $derived(`shadcn-svelte@latest add ${siteConfig.url}/r/${name}.json`);
</script>

<Tabs.Root bind:value={packageManager} class="mt-6 gap-0 overflow-hidden rounded-lg border bg-card">
	<Tabs.List class="w-full justify-start rounded-none border-0 border-b">
		{#each Object.keys(runners) as manager (manager)}
			<Tabs.Trigger value={manager} class="flex-none font-mono">{manager}</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{#each Object.entries(runners) as [manager, runner] (manager)}
		<Tabs.Content value={manager} class="relative">
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre
				tabindex="0"
				class="mr-14 ml-4 no-scrollbar overflow-x-auto py-3.5 font-mono">{runner} {args}</pre>
			<CopyButton text="{runner} {args}" />
		</Tabs.Content>
	{/each}
</Tabs.Root>

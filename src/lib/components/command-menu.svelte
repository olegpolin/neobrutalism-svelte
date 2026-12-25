<script lang="ts">
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CornerDownLeftIcon from '@lucide/svelte/icons/corner-down-left';
	import { docsNav } from '#lib/navigation.js';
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
	<Dialog.Content
		showCloseButton={false}
		class="gap-0 p-2 pb-12 shadow-2xl ring-4 ring-neutral-200/80 dark:ring-neutral-800"
	>
		<Dialog.Header class="sr-only">
			<Dialog.Title>Search documentation</Dialog.Title>
			<Dialog.Description>Search for a page to open.</Dialog.Description>
		</Dialog.Header>
		<Command.Root class="bg-transparent p-0">
			<Command.Input placeholder="Search documentation..." />
			<Command.List class="no-scrollbar min-h-80">
				<Command.Empty class="py-12 text-muted-foreground">No results found.</Command.Empty>
				{#each docsNav as group (group.title)}
					<Command.Group heading={group.title} class="**:data-command-group-heading:px-3">
						{#each group.items as item (item.href)}
							<Command.LinkItem
								href={item.href}
								value={item.title}
								class="h-9 px-3"
								onSelect={() => (open = false)}
							>
								<ArrowRightIcon />
								{item.title}
							</Command.LinkItem>
						{/each}
					</Command.Group>
				{/each}
			</Command.List>
		</Command.Root>
		<div
			class="absolute inset-x-0 bottom-0 flex h-10 items-center gap-2 rounded-b-xl border-t bg-muted/50 px-4 text-xs font-medium text-muted-foreground"
		>
			<Kbd class="border bg-background"><CornerDownLeftIcon /></Kbd>
			Go to Page
		</div>
	</Dialog.Content>
</Dialog.Root>

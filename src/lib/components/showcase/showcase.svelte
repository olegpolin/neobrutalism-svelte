<script lang="ts">
	import Account from './account.svelte';
	import Chat from './chat.svelte';
	import Elements from './elements.svelte';
	import Faq from './faq.svelte';
	import Notifications from './notifications.svelte';
	import Schedule from './schedule.svelte';
	import Team from './team.svelte';
	import Verify from './verify.svelte';
	import Visitors from './visitors.svelte';

	const columns = [
		[Visitors, Notifications, Team],
		[Account, Elements, Verify],
		[Chat, Schedule, Faq]
	];
</script>

<div class="@container">
	<div class="grid items-start gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
		{#each columns as cards, i (i)}
			<div
				class="flex min-w-0 flex-col gap-6 @2xl:last:col-span-2 @2xl:last:grid @2xl:last:grid-cols-2 @2xl:last:items-start @2xl:last:*:first:row-span-2 @5xl:last:col-span-1 @5xl:last:flex @5xl:last:items-stretch"
			>
				{#each cards as Card (Card)}
					<Card />
				{/each}
			</div>
		{/each}
	</div>
</div>

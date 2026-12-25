<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Item from '#lib/components/ui/item/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const roles = ['Owner', 'Editor', 'Viewer'];
	const members = $state([
		{ name: 'Sofia Davis', email: 'sofia@example.com', role: 'Owner' },
		{ name: 'Jackson Lee', email: 'jackson@example.com', role: 'Editor' },
		{ name: 'Isabella Nguyen', email: 'isabella@example.com', role: 'Viewer' }
	]);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Team</Card.Title>
		<Card.Description>Change what each person can do.</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		{#each members as member (member.email)}
			<Item.Root class="flex-nowrap p-0">
				<Item.Media>
					<Avatar.Root>
						<Avatar.Fallback>
							{member.name
								.split(' ')
								.map((part) => part[0])
								.join('')}
						</Avatar.Fallback>
					</Avatar.Root>
				</Item.Media>
				<Item.Content class="min-w-0">
					<Item.Title>{member.name}</Item.Title>
					<Item.Description class="block truncate">{member.email}</Item.Description>
				</Item.Content>
				<Item.Actions>
					<Select.Root type="single" bind:value={member.role}>
						<Select.Trigger size="sm" class="w-24" aria-label="Role of {member.name}">
							{member.role}
						</Select.Trigger>
						<Select.Content>
							<Select.Group>
								{#each roles as role (role)}
									<Select.Item value={role} />
								{/each}
							</Select.Group>
						</Select.Content>
					</Select.Root>
				</Item.Actions>
			</Item.Root>
		{/each}
	</Card.Content>
</Card.Root>

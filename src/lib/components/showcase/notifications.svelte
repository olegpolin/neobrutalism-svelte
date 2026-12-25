<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Slider } from '#lib/components/ui/slider/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';

	const settings = [
		{ id: 'mentions', title: 'Mentions', description: 'When someone mentions you.', checked: true },
		{ id: 'sounds', title: 'Sounds', description: 'Play a sound for new messages.', checked: false }
	];

	let volume = $state(60);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Notifications</Card.Title>
		<Card.Description>Choose what you hear about.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			{#each settings as { id, title, description, checked } (id)}
				<Field.Field orientation="horizontal">
					<Field.Content>
						<Field.Label for={id}>{title}</Field.Label>
						<Field.Description>{description}</Field.Description>
					</Field.Content>
					<Switch {id} {checked} />
				</Field.Field>
			{/each}
			<Field.Field>
				<Field.Title>Volume <span class="ml-auto tabular-nums">{volume}%</span></Field.Title>
				<Slider type="single" bind:value={volume} max={100} aria-label="Volume" />
			</Field.Field>
		</Field.Group>
	</Card.Content>
</Card.Root>

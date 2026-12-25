<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Checkbox } from '#lib/components/ui/checkbox/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

	const plans = [
		{ value: 'hobby', title: 'Hobby', description: 'For side projects.' },
		{ value: 'pro', title: 'Pro', description: 'For growing teams.' }
	];
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Create an account</Card.Title>
		<Card.Description>Pick a plan to get started.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="account-email">Email</Field.Label>
				<Input id="account-email" type="email" placeholder="you@example.com" />
			</Field.Field>
			<RadioGroup.Root value="pro" class="grid-cols-2" aria-label="Plan">
				{#each plans as { value, title, description } (value)}
					<Field.Label for="plan-{value}">
						<Field.Field orientation="horizontal">
							<Field.Content>
								<Field.Title>{title}</Field.Title>
								<Field.Description>{description}</Field.Description>
							</Field.Content>
							<RadioGroup.Item {value} id="plan-{value}" />
						</Field.Field>
					</Field.Label>
				{/each}
			</RadioGroup.Root>
			<Field.Field orientation="horizontal">
				<Checkbox id="account-terms" checked />
				<Field.Label for="account-terms" class="font-medium">I agree to the terms</Field.Label>
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer class="justify-between">
		<Button variant="outline">Cancel</Button>
		<Button>Create account</Button>
	</Card.Footer>
</Card.Root>

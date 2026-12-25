<script lang="ts">
	import SendIcon from '@lucide/svelte/icons/send-horizontal';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import * as Bubble from '#lib/components/ui/bubble/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as InputGroup from '#lib/components/ui/input-group/index.js';
	import * as Message from '#lib/components/ui/message/index.js';

	const messages = $state([
		{ id: 0, mine: false, text: 'The new buttons are live. Try pressing one.' },
		{ id: 1, mine: true, text: 'It sinks into its own shadow. I pressed it nine times.' },
		{ id: 2, mine: false, text: 'Only nine?' }
	]);
	let text = $state('');

	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!text.trim()) return;
		messages.push({ id: messages.length, mine: true, text });
		text = '';
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Chat</Card.Title>
		<Card.Description>Mia is online</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		{#each messages as { id, mine, text } (id)}
			<Message.Root align={mine ? 'end' : 'start'}>
				<Message.Avatar>
					<Avatar.Root><Avatar.Fallback>{mine ? 'ME' : 'MI'}</Avatar.Fallback></Avatar.Root>
				</Message.Avatar>
				<Message.Content>
					<Bubble.Root variant={mine ? 'default' : 'secondary'}>
						<Bubble.Content>{text}</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		{/each}
	</Card.Content>
	<Card.Footer>
		<form class="w-full" {onsubmit}>
			<InputGroup.Root>
				<InputGroup.Input bind:value={text} placeholder="Write a message..." aria-label="Message" />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Button type="submit" variant="default" size="icon-xs" aria-label="Send">
						<SendIcon />
					</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
		</form>
	</Card.Footer>
</Card.Root>

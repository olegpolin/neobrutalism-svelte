<script lang="ts">
	import * as Accordion from '#lib/components/ui/accordion/index.js';

	const questions = [
		{
			question: 'Is it free?',
			answer: 'Yes. The code is MIT licensed, for personal and commercial projects.'
		},
		{
			question: 'Can I change the components?',
			answer: 'Yes. Their code is copied into your project, so edit anything you like.'
		},
		{
			question: 'Does it work with shadcn-svelte?',
			answer: 'Yes. The components have the same names, props and variants.'
		}
	];
</script>

<Accordion.Root type="single" value="Is it free?">
	{#each questions as { question, answer } (question)}
		<Accordion.Item value={question}>
			<Accordion.Trigger>{question}</Accordion.Trigger>
			<Accordion.Content>{answer}</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>

<script lang="ts">
	import BoldIcon from '@lucide/svelte/icons/bold';
	import HeartIcon from '@lucide/svelte/icons/heart';
	import ItalicIcon from '@lucide/svelte/icons/italic';
	import UnderlineIcon from '@lucide/svelte/icons/underline';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Progress } from '#lib/components/ui/progress/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<Card.Root>
	<Card.Content class="flex flex-col gap-5">
		<div class="flex flex-wrap gap-4">
			<Button>Button</Button>
			<Button variant="outline">Outline</Button>
			<Button variant="secondary">Secondary</Button>
			<Button variant="outline" size="icon" aria-label="Like"><HeartIcon /></Button>
		</div>
		<div class="flex flex-wrap gap-2">
			<Badge>Badge</Badge>
			<Badge variant="secondary">Secondary</Badge>
			<Badge variant="outline">Outline</Badge>
			<Badge variant="destructive">Destructive</Badge>
		</div>
		<Progress value={66} aria-label="Progress" />
		<div class="flex flex-wrap items-center justify-between gap-4">
			<Tabs.Root value="week">
				<Tabs.List>
					<Tabs.Trigger value="day">Day</Tabs.Trigger>
					<Tabs.Trigger value="week">Week</Tabs.Trigger>
					<Tabs.Trigger value="month">Month</Tabs.Trigger>
				</Tabs.List>
			</Tabs.Root>
			<ToggleGroup.Root type="multiple" variant="outline" value={['bold']} aria-label="Text style">
				<ToggleGroup.Item value="bold" aria-label="Bold"><BoldIcon /></ToggleGroup.Item>
				<ToggleGroup.Item value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroup.Item>
				<ToggleGroup.Item value="underline" aria-label="Underline">
					<UnderlineIcon />
				</ToggleGroup.Item>
			</ToggleGroup.Root>
		</div>
	</Card.Content>
</Card.Root>

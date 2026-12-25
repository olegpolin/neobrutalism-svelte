<script lang="ts">
	import CheckIcon from '@lucide/svelte/icons/check';
	import HeartIcon from '@lucide/svelte/icons/heart';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Progress } from '#lib/components/ui/progress/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<!-- Decoration on both sides of the hero, only where there is room for it. -->
<div class="pointer-events-none mx-auto hidden max-w-7xl xl:block" aria-hidden="true" inert>
	<Card.Root class="absolute top-[14%] left-[5%] w-56 -rotate-6 gap-3">
		<Card.Content class="flex flex-col gap-3 font-bold">
			Launch day
			<Progress value={72} />
		</Card.Content>
	</Card.Root>
	<Button size="icon-lg" class="absolute bottom-[34%] left-[19%] rotate-12 bg-chart-3">
		<HeartIcon />
	</Button>
	<Badge class="absolute bottom-[14%] left-[8%] rotate-3 bg-chart-2 text-base shadow-md">
		<CheckIcon /> Copied
	</Badge>
	<Badge class="absolute top-[18%] right-[9%] rotate-6 bg-chart-5 text-base shadow-md">New</Badge>
	<Card.Root class="absolute right-[5%] bottom-[16%] w-60 rotate-3 gap-3 bg-chart-2">
		<Card.Content class="flex items-center justify-between font-bold text-primary-foreground">
			Loud mode <Switch checked />
		</Card.Content>
	</Card.Root>
</div>

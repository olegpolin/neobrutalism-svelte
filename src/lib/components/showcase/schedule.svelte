<script lang="ts">
	import { getLocalTimeZone, today } from '@internationalized/date';
	import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';
	import * as Card from '#lib/components/ui/card/index.js';

	const start = today(getLocalTimeZone()).set({ day: 9 });
	let value = $state({ start, end: start.add({ days: 8 }) });
</script>

<Card.Root>
	<Card.Content>
		<RangeCalendar bind:value class="mx-auto w-fit p-0" />
	</Card.Content>
</Card.Root>

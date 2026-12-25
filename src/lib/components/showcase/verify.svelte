<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Enter your code</Card.Title>
		<Card.Description>We sent it to you@example.com.</Card.Description>
	</Card.Header>
	<Card.Content>
		<InputOTP.Root maxlength={6} value="482" aria-label="Verification code">
			{#snippet children({ cells })}
				<InputOTP.Group>
					{#each cells.slice(0, 3) as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
				<InputOTP.Separator />
				<InputOTP.Group>
					{#each cells.slice(3) as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
			{/snippet}
		</InputOTP.Root>
	</Card.Content>
</Card.Root>

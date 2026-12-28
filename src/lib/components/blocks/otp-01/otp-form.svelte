<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';

  const id = $props.id();
</script>

<Card.Root>
  <Card.Header>
    <Card.Title class="text-xl"><h1>Enter verification code</h1></Card.Title>
    <Card.Description>We sent a 6-digit code to your email.</Card.Description>
  </Card.Header>
  <Card.Content>
    <form>
      <Field.Group>
        <Field.Field>
          <Field.Label for="otp-{id}">Verification code</Field.Label>
          <InputOTP.Root maxlength={6} inputId="otp-{id}" required>
            {#snippet children({ cells })}
              <InputOTP.Group class="w-full justify-between">
                {#each cells as cell, index (index)}
                  <InputOTP.Slot {cell} class="ms-0! rounded-lg" />
                {/each}
              </InputOTP.Group>
            {/snippet}
          </InputOTP.Root>
        </Field.Field>
        <Button type="submit">Verify</Button>
        <Field.Description class="text-center">
          Didn't receive the code? <a href="#top">Resend</a>
        </Field.Description>
      </Field.Group>
    </form>
  </Card.Content>
</Card.Root>

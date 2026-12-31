<script lang="ts">
  import { PinInput as InputOTPPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    cell,
    class: className,
    ...restProps
  }: InputOTPPrimitive.CellProps = $props();
</script>

<InputOTPPrimitive.Cell
  {cell}
  bind:ref
  data-slot="input-otp-slot"
  class={cn(
    'relative flex size-10 items-center justify-center border border-input bg-card font-mono text-lg not-first:-ms-0.5 first:rounded-s-lg last:rounded-e-lg aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:bg-secondary data-[active=true]:outline-3 data-[active=true]:outline-ring',
    className,
  )}
  {...restProps}
>
  {#snippet child({ props })}
    <div {...props} data-active={cell.isActive}>
      {cell.char}
      {#if cell.hasFakeCaret}
        <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div class="h-5 w-0.5 animate-caret-blink bg-foreground duration-1000"></div>
        </div>
      {/if}
    </div>
  {/snippet}
</InputOTPPrimitive.Cell>

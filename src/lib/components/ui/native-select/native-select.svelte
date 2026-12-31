<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLSelectAttributes } from 'svelte/elements';

  type NativeSelectProps = Omit<WithElementRef<HTMLSelectAttributes, HTMLSelectElement>, 'size'> & {
    size?: 'sm' | 'default';
  };

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    size = 'default',
    children,
    ...restProps
  }: NativeSelectProps = $props();
</script>

<div
  class={cn('group/native-select relative w-fit has-[select:disabled]:opacity-50', className)}
  data-slot="native-select-wrapper"
  data-size={size}
>
  <select
    bind:value
    bind:this={ref}
    data-slot="native-select"
    data-size={size}
    class="h-9 w-full min-w-0 appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm select-none disabled:cursor-not-allowed aria-invalid:border-destructive data-[size=sm]:h-8"
    {...restProps}
  >
    {@render children?.()}
  </select>
  <ChevronDownIcon
    class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
    aria-hidden
    data-slot="native-select-icon"
  />
</div>

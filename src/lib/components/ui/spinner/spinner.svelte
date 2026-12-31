<script lang="ts">
  import LoaderCircleIcon from '@lucide/svelte/icons/loader-circle';
  import type { LucideProps } from '@lucide/svelte';
  import { cn } from '#lib/utils.js';

  let {
    class: className,
    role = 'status',
    'aria-label': ariaLabel = 'Loading',
    ...restProps
  }: LucideProps = $props();
</script>

<LoaderCircleIcon
  {role}
  aria-label={ariaLabel}
  class={cn('size-4 animate-spin stroke-3', className)}
  {...restProps}
/>

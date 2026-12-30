<script lang="ts">
  import { mode } from 'mode-watcher';
  import { Toaster as Sonner, type ToasterProps as SonnerProps } from 'svelte-sonner';
  import LoaderCircleIcon from '@lucide/svelte/icons/loader-circle';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import CircleXIcon from '@lucide/svelte/icons/circle-x';
  import InfoIcon from '@lucide/svelte/icons/info';
  import TriangleExclamationPointIcon from '@lucide/svelte/icons/triangle-exclamation-point';
  import XIcon from '@lucide/svelte/icons/x';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  let { toastOptions, ...restProps }: SonnerProps = $props();
</script>

<Sonner
  theme={mode.current}
  class="toaster group"
  style="--success-border: var(--border); --info-border: var(--border); --warning-border: var(--border); --error-border: var(--border);"
  closeButton
  toastOptions={{
    unstyled: true,
    ...toastOptions,
    classes: {
      toast:
        'flex w-(--width) items-center gap-3 rounded-lg border bg-popover p-4 font-sans text-sm text-popover-foreground shadow-md duration-200! focus-visible:shadow-md! focus-visible:outline-3! focus-visible:outline-ring! data-[expanded=false]:data-[front=false]:*:opacity-0',
      content: 'min-w-0 flex-1',
      title: 'font-bold',
      description: 'text-muted-foreground',
      icon: 'relative size-5 shrink-0',
      actionButton: buttonVariants({ size: 'xs' }),
      cancelButton: buttonVariants({ variant: 'outline', size: 'xs' }),
      closeButton: buttonVariants({ variant: 'ghost', size: 'icon-xs', class: 'order-last -mr-1' }),
      ...toastOptions?.classes,
    },
  }}
  {...restProps}
>
  {#snippet loadingIcon()}
    <LoaderCircleIcon class="size-5 animate-spin" />
  {/snippet}
  {#snippet successIcon()}
    <CircleCheckIcon class="size-5 fill-green-400 text-black" />
  {/snippet}
  {#snippet errorIcon()}
    <CircleXIcon class="size-5 fill-red-400 text-black" />
  {/snippet}
  {#snippet infoIcon()}
    <InfoIcon class="size-5 fill-sky-400 text-black" />
  {/snippet}
  {#snippet warningIcon()}
    <TriangleExclamationPointIcon class="size-5 fill-amber-400 text-black" />
  {/snippet}
  {#snippet closeIcon()}
    <XIcon />
  {/snippet}
</Sonner>

<script lang="ts">
  import emblaCarouselSvelte from 'embla-carousel-svelte';
  import { fromAction } from 'svelte/attachments';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import { type CarouselOptions, getEmblaContext } from './context.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

  const emblaCtx = getEmblaContext('<Carousel.Content/>');

  const getOptions = (): CarouselOptions => ({
    container: '[data-embla-container]',
    slides: '[data-embla-slide]',
    direction: document.dir === 'rtl' ? 'rtl' : 'ltr',
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
    ...emblaCtx.options,
    axis: emblaCtx.orientation === 'horizontal' ? 'x' : 'y',
  });
</script>

<div
  data-slot="carousel-content"
  class="-m-1.5 overflow-hidden p-1.5"
  {@attach fromAction(emblaCarouselSvelte, () => ({
    options: getOptions(),
    plugins: emblaCtx.plugins,
  }))}
  {...{ onemblaInit: emblaCtx.onInit }}
>
  <div
    bind:this={ref}
    class={cn(
      'flex',
      emblaCtx.orientation === 'horizontal' ? '-ms-4' : '-mt-4 flex-col',
      className,
    )}
    data-embla-container=""
    {...restProps}
  >
    {@render children?.()}
  </div>
</div>

---
title: Carousel
description: A carousel with motion and swipe built using Embla.
doc: https://www.embla-carousel.com/docs/v8/get-started/svelte
api: https://www.embla-carousel.com/docs/v8/api
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<div class="w-full max-w-sm px-12">
  <Carousel.Root>
    <Carousel.Content>
      {#each { length: 5 }, i (i)}
        <Carousel.Item>
          <Card.Root>
            <Card.Content class="flex aspect-square items-center justify-center p-6">
              <span class="text-4xl font-bold">{i + 1}</span>
            </Card.Content>
          </Card.Root>
        </Carousel.Item>
      {/each}
    </Carousel.Content>
    <Carousel.Previous />
    <Carousel.Next />
  </Carousel.Root>
</div>
```

## Installation

<InstallCommand name="carousel" />

## Usage

```svelte
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root>
  <Carousel.Content>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

The arrows sit outside the carousel, so leave 48px on both sides, for example with `px-12` on a wrapper.

## About

The carousel component is built using the [Embla Carousel](https://www.embla-carousel.com/docs/v8/get-started/svelte) library.

## Sizes

To set the size of the items, use the `basis` utility class on `Carousel.Item`.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<div class="w-full max-w-md px-12">
  <Carousel.Root
    opts={{
      align: 'start',
    }}
  >
    <Carousel.Content>
      {#each { length: 5 }, i (i)}
        <Carousel.Item class="basis-1/2 lg:basis-1/3">
          <Card.Root>
            <Card.Content class="flex aspect-square items-center justify-center">
              <span class="text-3xl font-bold">{i + 1}</span>
            </Card.Content>
          </Card.Root>
        </Carousel.Item>
      {/each}
    </Carousel.Content>
    <Carousel.Previous />
    <Carousel.Next />
  </Carousel.Root>
</div>
```

```svelte
<!-- 50% on small screens and 33% on larger screens. -->
<Carousel.Root>
  <Carousel.Content>
    <Carousel.Item class="md:basis-1/2 lg:basis-1/3">...</Carousel.Item>
    <Carousel.Item class="md:basis-1/2 lg:basis-1/3">...</Carousel.Item>
    <Carousel.Item class="md:basis-1/2 lg:basis-1/3">...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## Spacing

To set the spacing between the items, use a `ps-[VALUE]` utility on `Carousel.Item` and a negative `-ms-[VALUE]` on `Carousel.Content`.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<div class="w-full max-w-md px-12">
  <Carousel.Root opts={{ align: 'start' }}>
    <Carousel.Content class="-ms-8">
      {#each { length: 5 }, i (i)}
        <Carousel.Item class="basis-1/2 ps-8">
          <Card.Root>
            <Card.Content class="flex aspect-square items-center justify-center">
              <span class="text-2xl font-bold">{i + 1}</span>
            </Card.Content>
          </Card.Root>
        </Carousel.Item>
      {/each}
    </Carousel.Content>
    <Carousel.Previous />
    <Carousel.Next />
  </Carousel.Root>
</div>
```

```svelte
<Carousel.Root>
  <Carousel.Content class="-ms-6 md:-ms-8">
    <Carousel.Item class="ps-6 md:ps-8">...</Carousel.Item>
    <Carousel.Item class="ps-6 md:ps-8">...</Carousel.Item>
    <Carousel.Item class="ps-6 md:ps-8">...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## Orientation

Use the `orientation` prop to set the orientation of the carousel.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root
  opts={{
    align: 'start',
  }}
  orientation="vertical"
  class="my-12 w-full max-w-xs"
>
  <Carousel.Content class="h-76">
    {#each { length: 5 }, i (i)}
      <Carousel.Item class="basis-1/2">
        <Card.Root>
          <Card.Content class="flex items-center justify-center p-6">
            <span class="text-3xl font-bold">{i + 1}</span>
          </Card.Content>
        </Card.Root>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

## Options

You can pass options to the carousel using the `opts` prop. See the [Embla Carousel docs](https://www.embla-carousel.com/docs/v8/api/options) for more information.

```svelte
<Carousel.Root
  opts={{
    align: 'start',
    loop: true,
  }}
>
  <Carousel.Content>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## API

Use reactive state and the `setApi` prop to get an instance of the carousel API.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
  import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';

  let api = $state<CarouselAPI>();

  const count = $derived(api ? api.scrollSnapList().length : 0);
  let current = $state(0);

  $effect(() => {
    if (api) {
      current = api.selectedScrollSnap() + 1;
      api.on('select', () => {
        current = api!.selectedScrollSnap() + 1;
      });
    }
  });
</script>

<div class="w-full max-w-sm px-12">
  <Carousel.Root setApi={(emblaApi) => (api = emblaApi)}>
    <Carousel.Content>
      {#each { length: 5 }, i (i)}
        <Carousel.Item>
          <Card.Root>
            <Card.Content class="flex aspect-square items-center justify-center p-6">
              <span class="text-4xl font-bold">{i + 1}</span>
            </Card.Content>
          </Card.Root>
        </Carousel.Item>
      {/each}
    </Carousel.Content>
    <Carousel.Previous />
    <Carousel.Next />
  </Carousel.Root>
  <div class="pt-4 text-center text-sm text-muted-foreground">Slide {current} of {count}</div>
</div>
```

## Events

You can listen to events using the API instance from `setApi`. See the [Embla Carousel docs](https://www.embla-carousel.com/docs/v8/api/events) for the list of events.

```svelte
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';
  import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';

  let api = $state<CarouselAPI>();

  $effect(() => {
    api?.on('select', () => {
      // Do something on select.
    });
  });
</script>

<Carousel.Root setApi={(emblaApi) => (api = emblaApi)}>
  <Carousel.Content>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
  </Carousel.Content>
</Carousel.Root>
```

## Plugins

Use the `plugins` prop to add plugins to the carousel. This example needs the `embla-carousel-autoplay` package. See the [Embla Carousel docs](https://www.embla-carousel.com/docs/v8/plugins) for more information.

```svelte
<script lang="ts">
  import Autoplay from 'embla-carousel-autoplay';
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const plugin = Autoplay({ delay: 2000, stopOnInteraction: true });
</script>

<Carousel.Root plugins={[plugin]} onmouseenter={plugin.stop} onmouseleave={plugin.reset}>
  <!-- ... -->
</Carousel.Root>
```

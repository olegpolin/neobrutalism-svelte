---
title: Navigation Menu
description: A collection of links for navigating websites.
doc: https://bits-ui.com/docs/components/navigation-menu
api: https://bits-ui.com/docs/components/navigation-menu#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import CircleExclamationPointIcon from '@lucide/svelte/icons/circle-exclamation-point';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import CircleDashedIcon from '@lucide/svelte/icons/circle-dashed';
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
  import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';

  const components: { title: string; href: string; description: string }[] = [
    {
      title: 'Alert Dialog',
      href: '/docs/components/alert-dialog',
      description:
        'A modal dialog that interrupts the user with important content and expects a response.',
    },
    {
      title: 'Hover Card',
      href: '/docs/components/hover-card',
      description: 'For sighted users to preview content available behind a link.',
    },
    {
      title: 'Progress',
      href: '/docs/components/progress',
      description:
        'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.',
    },
    {
      title: 'Tabs',
      href: '/docs/components/tabs',
      description:
        'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
    },
  ];
</script>

{#snippet ListItem({ title, content, href }: { title: string; content: string; href: string })}
  <li>
    <NavigationMenu.Link {href}>
      <div class="flex flex-col gap-1 text-sm">
        <div class="leading-none font-bold">{title}</div>
        <div class="line-clamp-2 text-muted-foreground">{content}</div>
      </div>
    </NavigationMenu.Link>
  </li>
{/snippet}

<NavigationMenu.Root class="self-start">
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Getting started</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-72 sm:w-96">
          {@render ListItem({
            href: '/docs',
            title: 'Introduction',
            content: 'Re-usable components built with Tailwind CSS.',
          })}
          {@render ListItem({
            href: '/docs/installation',
            title: 'Installation',
            content: 'How to install dependencies and structure your app.',
          })}
          {@render ListItem({
            href: '/docs/theming',
            title: 'Theming',
            content: 'Change the colors, the radius and the shadows.',
          })}
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item class="hidden md:block">
      <NavigationMenu.Trigger>Components</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="grid w-125 grid-cols-2 gap-1">
          {#each components as component (component.title)}
            {@render ListItem({
              href: component.href,
              title: component.title,
              content: component.description,
            })}
          {/each}
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>With Icon</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-48">
          <li>
            <NavigationMenu.Link href="#top">
              <CircleExclamationPointIcon />
              Backlog
            </NavigationMenu.Link>
          </li>
          <li>
            <NavigationMenu.Link href="#top">
              <CircleDashedIcon />
              To Do
            </NavigationMenu.Link>
          </li>
          <li>
            <NavigationMenu.Link href="#top">
              <CircleCheckIcon />
              Done
            </NavigationMenu.Link>
          </li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="/docs" class={navigationMenuTriggerStyle()}>
        Docs
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Installation

<InstallCommand name="navigation-menu" />

## Usage

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Item One</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link>Link</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Link Component

Use the `href` prop on `NavigationMenu.Link` to render a link. You can style it like a trigger with `navigationMenuTriggerStyle()`.

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
  import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
</script>

<NavigationMenu.Item>
  <NavigationMenu.Link href="/docs" class={navigationMenuTriggerStyle()}>
    Documentation
  </NavigationMenu.Link>
</NavigationMenu.Item>
```

## Viewport

All panels share one viewport that resizes between them. Set `viewport={false}` to open each panel under its own trigger.

```svelte run
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root viewport={false} class="self-start">
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-40">
          <li><NavigationMenu.Link href="#top">Features</NavigationMenu.Link></li>
          <li><NavigationMenu.Link href="#top">Pricing</NavigationMenu.Link></li>
          <li><NavigationMenu.Link href="#top">Changelog</NavigationMenu.Link></li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Company</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-40">
          <li><NavigationMenu.Link href="#top">About</NavigationMenu.Link></li>
          <li><NavigationMenu.Link href="#top">Careers</NavigationMenu.Link></li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Indicator

Add `NavigationMenu.Indicator` to the list to point at the open trigger. It works with the shared viewport.

```svelte run
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root class="self-start">
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-40">
          <li><NavigationMenu.Link href="#top">Features</NavigationMenu.Link></li>
          <li><NavigationMenu.Link href="#top">Pricing</NavigationMenu.Link></li>
          <li><NavigationMenu.Link href="#top">Changelog</NavigationMenu.Link></li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Company</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-40">
          <li><NavigationMenu.Link href="#top">About</NavigationMenu.Link></li>
          <li><NavigationMenu.Link href="#top">Careers</NavigationMenu.Link></li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Indicator />
  </NavigationMenu.List>
</NavigationMenu.Root>
```

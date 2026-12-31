---
title: Avatar
description: An image element with a fallback for representing the user.
doc: https://bits-ui.com/docs/components/avatar
api: https://bits-ui.com/docs/components/avatar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-6 md:gap-12">
  <Avatar.Root>
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
    <Avatar.Fallback>ER</Avatar.Fallback>
    <Avatar.Badge class="bg-green-500" />
  </Avatar.Root>
  <Avatar.Group>
    <Avatar.Root>
      <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
      <Avatar.Fallback>CN</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.Root>
      <Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
      <Avatar.Fallback>LR</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.Root>
      <Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
      <Avatar.Fallback>ER</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.GroupCount>+3</Avatar.GroupCount>
  </Avatar.Group>
</div>
```

## Installation

<InstallCommand name="avatar" />

## Usage

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
  <Avatar.Fallback>CN</Avatar.Fallback>
</Avatar.Root>
```

## Basic

A basic avatar component with an image and a fallback.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
  <Avatar.Fallback>CN</Avatar.Fallback>
</Avatar.Root>
```

## Badge

Use the `Avatar.Badge` component to add a badge to the avatar. The badge is positioned at the bottom right of the avatar. Use the `class` prop to add custom styles to the badge such as custom colors, sizes, etc.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
  <Avatar.Fallback>CN</Avatar.Fallback>
  <Avatar.Badge class="bg-green-500" />
</Avatar.Root>
```

## Badge with Icon

You can also use an icon inside `<Avatar.Badge>`.

```svelte run
<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="https://github.com/pranathip.png" alt="@pranathip" />
  <Avatar.Fallback>PP</Avatar.Fallback>
  <Avatar.Badge>
    <PlusIcon />
  </Avatar.Badge>
</Avatar.Root>
```

## Avatar Group

Use the `Avatar.Group` component to add a group of avatars.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Group>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
    <Avatar.Fallback>LR</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
    <Avatar.Fallback>ER</Avatar.Fallback>
  </Avatar.Root>
</Avatar.Group>
```

## Avatar Group Count

Use `<Avatar.GroupCount>` to add a count to the group.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Group>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
    <Avatar.Fallback>LR</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
    <Avatar.Fallback>ER</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.GroupCount>+3</Avatar.GroupCount>
</Avatar.Group>
```

## Avatar Group with Icon

You can also use an icon inside `<Avatar.GroupCount>`.

```svelte run
<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Group>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
    <Avatar.Fallback>LR</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
    <Avatar.Fallback>ER</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.GroupCount>
    <PlusIcon />
  </Avatar.GroupCount>
</Avatar.Group>
```

## Sizes

Use the `size` prop to change the size of the avatar.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex flex-wrap items-center gap-4">
  <Avatar.Root size="sm">
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root size="lg">
    <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
    <Avatar.Fallback>CN</Avatar.Fallback>
  </Avatar.Root>
</div>
```

## Dropdown

You can use the `Avatar` component as a trigger for a dropdown menu.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="ghost" size="icon" class="rounded-full" aria-label="Open menu">
        <Avatar.Root>
          <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
          <Avatar.Fallback>CN</Avatar.Fallback>
        </Avatar.Root>
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-32">
    <DropdownMenu.Group>
      <DropdownMenu.Item>Profile</DropdownMenu.Item>
      <DropdownMenu.Item>Billing</DropdownMenu.Item>
      <DropdownMenu.Item>Settings</DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Group>
      <DropdownMenu.Item variant="destructive">Log out</DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

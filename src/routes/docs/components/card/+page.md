---
title: Card
description: Displays a card with header, content, and footer.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Login to your account</Card.Title>
    <Card.Description>Enter your email below to login to your account</Card.Description>
    <Card.Action>
      <Button variant="link" class="px-0">Sign Up</Button>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <form id="login-form">
      <div class="flex flex-col gap-6">
        <div class="grid gap-2">
          <Label for="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" required />
        </div>
        <div class="grid gap-2">
          <div class="flex items-center">
            <Label for="password">Password</Label>
            <a href="#top" class="ml-auto text-sm underline decoration-2 underline-offset-4">
              Forgot your password?
            </a>
          </div>
          <Input id="password" type="password" required />
        </div>
      </div>
    </form>
  </Card.Content>
  <Card.Footer class="flex-col gap-4">
    <Button type="submit" form="login-form" class="w-full">Login</Button>
    <Button variant="outline" class="w-full">Login with Google</Button>
  </Card.Footer>
</Card.Root>
```

## Installation

<InstallCommand name="card" />

## Usage

```svelte
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
    <Card.Description>Card Description</Card.Description>
    <Card.Action>Card Action</Card.Action>
  </Card.Header>
  <Card.Content><p>Card Content</p></Card.Content>
  <Card.Footer><p>Card Footer</p></Card.Footer>
</Card.Root>
```

## Size

Use the `size="sm"` prop to set the size of the card to small. The small size variant uses smaller spacing.

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const featureName = 'Scheduled reports';
  const steps = [
    'Choose a schedule (daily, or weekly).',
    'Send to channels or specific teammates.',
    'Include charts, tables, and key metrics.',
  ];
</script>

<Card.Root size="sm" class="w-full max-w-xs">
  <Card.Header>
    <Card.Title>{featureName}</Card.Title>
    <Card.Description>Weekly snapshots. No more manual exports.</Card.Description>
  </Card.Header>
  <Card.Content>
    <ul class="grid gap-2 py-2 text-sm">
      {#each steps as step (step)}
        <li class="flex gap-2">
          <ChevronRightIcon class="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <span>{step}</span>
        </li>
      {/each}
    </ul>
  </Card.Content>
  <Card.Footer class="flex-col gap-4">
    <Button size="sm" class="w-full">Set up scheduled reports</Button>
    <Button variant="outline" size="sm" class="w-full">See what's new</Button>
  </Card.Footer>
</Card.Root>
```

## Spacing

In addition to the `size` prop, you can use the `--card-spacing` CSS variable to control the spacing between sections and the inset of card parts.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';

  const spacingOptions = [
    {
      className: '[--card-spacing:--spacing(4)]',
      label: '16px',
      value: '4',
    },
    {
      className: '[--card-spacing:--spacing(5)]',
      label: '20px',
      value: '5',
    },
    {
      className: '[--card-spacing:--spacing(6)]',
      label: '24px',
      value: '6',
    },
    {
      className: '[--card-spacing:--spacing(8)]',
      label: '32px',
      value: '8',
    },
  ];

  let spacing = $state('5');
  let selectedSpacing = $derived(spacingOptions.find((option) => option.value === spacing));
</script>

<div class="grid w-full max-w-sm gap-4">
  <ToggleGroup.Root
    type="single"
    bind:value={spacing}
    variant="outline"
    size="sm"
    class="justify-center"
  >
    {#each spacingOptions as option (option.value)}
      <ToggleGroup.Item value={option.value}>{option.label}</ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>
  <Card.Root class={selectedSpacing?.className}>
    <Card.Header>
      <Card.Title>Login to your account</Card.Title>
      <Card.Description>Enter your email below to login to your account</Card.Description>
      <Card.Action>
        <Button variant="link" class="px-0">Sign Up</Button>
      </Card.Action>
    </Card.Header>
    <Card.Content>
      <form id="spacing-form">
        <div class="flex flex-col gap-6">
          <div class="grid gap-2">
            <Label for="email-spacing">Email</Label>
            <Input id="email-spacing" type="email" placeholder="m@example.com" required />
          </div>
          <div class="grid gap-2">
            <div class="flex items-center">
              <Label for="password-spacing">Password</Label>
              <a href="#top" class="ml-auto text-sm underline decoration-2 underline-offset-4">
                Forgot your password?
              </a>
            </div>
            <Input id="password-spacing" type="password" required />
          </div>
        </div>
      </form>
    </Card.Content>
    <Card.Footer class="flex-col gap-4">
      <Button type="submit" form="spacing-form" class="w-full">Login</Button>
      <Button variant="outline" class="w-full">Login with Google</Button>
    </Card.Footer>
  </Card.Root>
</div>
```

Use negative margins with `-mx-(--card-spacing)` to make content go edge to edge while keeping it aligned with the card inset. When the edge-to-edge content sits above a footer, use `-mb-(--card-spacing)` on `Card.Content` to remove the section gap.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Terms of Service</Card.Title>
    <Card.Description>Review the terms before accepting the agreement.</Card.Description>
  </Card.Header>
  <Card.Content class="-mb-(--card-spacing)">
    <div
      class="-mx-(--card-spacing) max-h-48 space-y-4 overflow-y-scroll border-t bg-muted px-(--card-spacing) py-4 text-sm leading-relaxed focus-visible:-outline-offset-3"
    >
      <p>
        These terms govern your use of the workspace, including access to shared documents, project
        files, and collaboration tools.
      </p>
      <p>
        You are responsible for the content you upload and for ensuring that your team has the
        appropriate permissions to view or edit it.
      </p>
      <p>
        We may update features or limits as the service evolves. When those changes materially
        affect your workflow, we will notify your workspace administrators.
      </p>
      <p>
        By continuing, you agree to keep your account credentials secure and to follow your
        organization's acceptable use policies.
      </p>
    </div>
  </Card.Content>
  <Card.Footer class="justify-end gap-4">
    <Button variant="outline">Decline</Button>
    <Button>Accept</Button>
  </Card.Footer>
</Card.Root>
```

## Image

Add an image before the card header to create a card with an image.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Card.Root class="w-full max-w-sm">
  <img
    src="https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=800&q=80"
    alt="Event cover"
    class="aspect-video w-full object-cover"
  />
  <Card.Header>
    <Card.Action>
      <Badge variant="secondary">Featured</Badge>
    </Card.Action>
    <Card.Title>Design systems meetup</Card.Title>
    <Card.Description>
      A practical talk on component APIs, accessibility, and shipping faster.
    </Card.Description>
  </Card.Header>
  <Card.Footer>
    <Button class="w-full">View Event</Button>
  </Card.Footer>
</Card.Root>
```

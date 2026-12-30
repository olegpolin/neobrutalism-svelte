---
title: Input Group
description: Add addons, buttons, and helper content to inputs.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">12 results</InputGroup.Addon>
</InputGroup.Root>
```

## Installation

<InstallCommand name="input-group" />

## Usage

```svelte
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root>
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button>Search</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Align

Use the `align` prop on `InputGroup.Addon` to position the addon. Always place the addon after the input in the markup, so focus works correctly.

### inline-start

Use `align="inline-start"` to position the addon at the start of the input. This is the default.

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Field class="max-w-sm">
  <Field.Label for="inline-start-input">Input</Field.Label>
  <InputGroup.Root>
    <InputGroup.Input id="inline-start-input" placeholder="Search..." />
    <InputGroup.Addon align="inline-start">
      <SearchIcon class="text-muted-foreground" />
    </InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>Icon positioned at the start.</Field.Description>
</Field.Field>
```

### inline-end

Use `align="inline-end"` to position the addon at the end of the input.

```svelte run
<script lang="ts">
  import EyeOffIcon from '@lucide/svelte/icons/eye-off';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Field class="max-w-sm">
  <Field.Label for="inline-end-input">Input</Field.Label>
  <InputGroup.Root>
    <InputGroup.Input id="inline-end-input" type="password" placeholder="Enter password" />
    <InputGroup.Addon align="inline-end">
      <EyeOffIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>Icon positioned at the end.</Field.Description>
</Field.Field>
```

### block-start

Use `align="block-start"` to position the addon above the input.

```svelte run
<script lang="ts">
  import CopyIcon from '@lucide/svelte/icons/copy';
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Group class="max-w-sm">
  <Field.Field>
    <Field.Label for="block-start-input">Input</Field.Label>
    <InputGroup.Root class="h-auto">
      <InputGroup.Input id="block-start-input" placeholder="Enter your name" />
      <InputGroup.Addon align="block-start">
        <InputGroup.Text>Full Name</InputGroup.Text>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Header positioned above the input.</Field.Description>
  </Field.Field>
  <Field.Field>
    <Field.Label for="block-start-textarea">Textarea</Field.Label>
    <InputGroup.Root>
      <InputGroup.Textarea
        id="block-start-textarea"
        placeholder="console.log('Hello, world!');"
        class="font-mono text-sm"
      />
      <InputGroup.Addon align="block-start">
        <FileCodeIcon class="text-muted-foreground" />
        <InputGroup.Text class="font-mono">script.js</InputGroup.Text>
        <InputGroup.Button size="icon-xs" class="ml-auto">
          <CopyIcon />
          <span class="sr-only">Copy</span>
        </InputGroup.Button>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Header positioned above the textarea.</Field.Description>
  </Field.Field>
</Field.Group>
```

### block-end

Use `align="block-end"` to position the addon below the input.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Group class="max-w-sm">
  <Field.Field>
    <Field.Label for="block-end-input">Input</Field.Label>
    <InputGroup.Root class="h-auto">
      <InputGroup.Input id="block-end-input" placeholder="Enter amount" />
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>USD</InputGroup.Text>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Footer positioned below the input.</Field.Description>
  </Field.Field>
  <Field.Field>
    <Field.Label for="block-end-textarea">Textarea</Field.Label>
    <InputGroup.Root>
      <InputGroup.Textarea id="block-end-textarea" placeholder="Write a comment..." />
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>0/280</InputGroup.Text>
        <InputGroup.Button variant="default" size="sm" class="ml-auto">Post</InputGroup.Button>
      </InputGroup.Addon>
    </InputGroup.Root>
    <Field.Description>Footer positioned below the textarea.</Field.Description>
  </Field.Field>
</Field.Group>
```

## Icon

```svelte run
<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import CreditCardIcon from '@lucide/svelte/icons/credit-card';
  import InfoIcon from '@lucide/svelte/icons/info';
  import MailIcon from '@lucide/svelte/icons/mail';
  import SearchIcon from '@lucide/svelte/icons/search';
  import StarIcon from '@lucide/svelte/icons/star';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Search..." />
    <InputGroup.Addon>
      <SearchIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input type="email" placeholder="Enter your email" />
    <InputGroup.Addon>
      <MailIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Card number" />
    <InputGroup.Addon>
      <CreditCardIcon />
    </InputGroup.Addon>
    <InputGroup.Addon align="inline-end">
      <CheckIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Card number" />
    <InputGroup.Addon align="inline-end">
      <StarIcon />
      <InfoIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Text

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <InputGroup.Addon>
      <InputGroup.Text>$</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Input placeholder="0.00" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>USD</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Addon>
      <InputGroup.Text>https://</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Input placeholder="example.com" class="ps-0.5!" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>.com</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter your username" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>@company.com</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Textarea placeholder="Enter your message" />
    <InputGroup.Addon align="block-end">
      <InputGroup.Text class="text-xs text-muted-foreground">120 characters left</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Button

```svelte run
<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import InfoIcon from '@lucide/svelte/icons/info';
  import StarIcon from '@lucide/svelte/icons/star';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  let isFavorite = $state(false);

  let copied = $state(false);

  async function copy() {
    await navigator.clipboard.writeText('https://x.com/shadcn');
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <InputGroup.Input placeholder="https://x.com/shadcn" readonly />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button aria-label="Copy" title="Copy" size="icon-xs" onclick={copy}>
        {#if copied}
          <CheckIcon />
        {:else}
          <CopyIcon />
        {/if}
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root class="[--radius:9999px]">
    <Popover.Root>
      <Popover.Trigger>
        {#snippet child({ props })}
          <InputGroup.Addon>
            <InputGroup.Button
              {...props}
              variant="secondary"
              size="icon-xs"
              aria-label="Connection info"
            >
              <InfoIcon />
            </InputGroup.Button>
          </InputGroup.Addon>
        {/snippet}
      </Popover.Trigger>
      <Popover.Content align="start" class="flex flex-col gap-1 rounded-xl text-sm">
        <p class="font-medium">Your connection is not secure.</p>
        <p>You should not enter any sensitive information on this site.</p>
      </Popover.Content>
    </Popover.Root>
    <InputGroup.Addon class="ps-1.5 text-muted-foreground">https://</InputGroup.Addon>
    <InputGroup.Input id="input-secure-19" aria-label="Address" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button
        onclick={() => (isFavorite = !isFavorite)}
        size="icon-xs"
        aria-label="Favorite"
        aria-pressed={isFavorite}
      >
        <StarIcon class={isFavorite ? 'fill-primary' : ''} />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Type to search..." />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button variant="secondary">Search</InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Kbd

```svelte run
<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Kbd } from '#lib/components/ui/kbd/index.js';
</script>

<InputGroup.Root class="max-w-sm">
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon class="text-muted-foreground" />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <Kbd>⌘K</Kbd>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Dropdown

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-4">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter file name" />
    <InputGroup.Addon align="inline-end">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} aria-label="More" size="icon-xs">
              <EllipsisIcon />
            </InputGroup.Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end" sideOffset={8} alignOffset={-4}>
          <DropdownMenu.Group>
            <DropdownMenu.Item>Settings</DropdownMenu.Item>
            <DropdownMenu.Item>Copy path</DropdownMenu.Item>
            <DropdownMenu.Item>Open location</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter search query" />
    <InputGroup.Addon align="inline-end">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} class="pe-1 text-xs">
              Search In... <ChevronDownIcon class="size-3" />
            </InputGroup.Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end" sideOffset={8} alignOffset={-4}>
          <DropdownMenu.Group>
            <DropdownMenu.Item>Documentation</DropdownMenu.Item>
            <DropdownMenu.Item>Blog Posts</DropdownMenu.Item>
            <DropdownMenu.Item>Changelog</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Tooltip

```svelte run
<script lang="ts">
  import CircleQuestionMarkIcon from '@lucide/svelte/icons/circle-question-mark';
  import InfoIcon from '@lucide/svelte/icons/info';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<div class="grid w-full max-w-sm gap-4">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter password" type="password" />
    <InputGroup.Addon align="inline-end">
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <InputGroup.Button {...props} variant="ghost" aria-label="Info" size="icon-xs">
                <InfoIcon />
              </InputGroup.Button>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>
            <p>Password must be at least 8 characters</p>
          </Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Your email address" />
    <InputGroup.Addon align="inline-end">
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <InputGroup.Button {...props} variant="ghost" aria-label="Help" size="icon-xs">
                <CircleQuestionMarkIcon />
              </InputGroup.Button>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>
            <p>We'll use this to send you notifications</p>
          </Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Enter API key" />
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger>
          {#snippet child({ props })}
            <InputGroup.Addon>
              <InputGroup.Button {...props} variant="ghost" aria-label="Help" size="icon-xs">
                <CircleQuestionMarkIcon />
              </InputGroup.Button>
            </InputGroup.Addon>
          {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Content side="left">
          <p>Click for help with API keys</p>
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  </InputGroup.Root>
</div>
```

## Label

```svelte run
<script lang="ts">
  import InfoIcon from '@lucide/svelte/icons/info';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<div class="grid w-full max-w-sm gap-4">
  <InputGroup.Root>
    <InputGroup.Input id="email" placeholder="shadcn" />
    <InputGroup.Addon>
      <Label for="email">@</Label>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input id="email-2" placeholder="shadcn@vercel.com" />
    <InputGroup.Addon align="block-start">
      <Label for="email-2" class="text-foreground">Email</Label>
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <InputGroup.Button
                {...props}
                variant="ghost"
                aria-label="Help"
                class="ms-auto rounded-full"
                size="icon-xs"
              >
                <InfoIcon />
              </InputGroup.Button>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>
            <p>We'll use this to send you notifications</p>
          </Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Spinner

```svelte run
<script lang="ts">
  import LoaderIcon from '@lucide/svelte/icons/loader';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="grid w-full max-w-sm gap-4">
  <InputGroup.Root>
    <InputGroup.Input placeholder="Searching..." />
    <InputGroup.Addon align="inline-end">
      <Spinner />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Processing..." />
    <InputGroup.Addon>
      <Spinner />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Saving changes..." />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>Saving...</InputGroup.Text>
      <Spinner />
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="Refreshing data..." />
    <InputGroup.Addon>
      <LoaderIcon class="animate-spin" />
    </InputGroup.Addon>
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text class="text-muted-foreground">Please wait...</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Textarea

```svelte run
<script lang="ts">
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import CornerDownLeftIcon from '@lucide/svelte/icons/corner-down-left';
  import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-md gap-4">
  <InputGroup.Root>
    <InputGroup.Textarea
      id="textarea-code-32"
      placeholder="console.log('Hello, world!');"
      class="min-h-48"
    />
    <InputGroup.Addon align="block-end" class="border-t">
      <InputGroup.Text>Line 1, Column 1</InputGroup.Text>
      <InputGroup.Button size="sm" class="ms-auto" variant="default">
        Run <CornerDownLeftIcon />
      </InputGroup.Button>
    </InputGroup.Addon>
    <InputGroup.Addon align="block-start" class="border-b">
      <InputGroup.Text class="font-mono">
        <FileCodeIcon />
        script.js
      </InputGroup.Text>
      <InputGroup.Button class="ms-auto" size="icon-xs" aria-label="Refresh">
        <RefreshCwIcon />
      </InputGroup.Button>
      <InputGroup.Button size="icon-xs" aria-label="Copy">
        <CopyIcon />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Custom Input

Add the `data-slot="input-group-control"` attribute to your custom input for automatic focus state handling. Here is a custom auto-resizing textarea.

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<div class="grid w-full max-w-sm gap-6">
  <InputGroup.Root>
    <textarea
      data-slot="input-group-control"
      class="field-sizing-content min-h-16 w-full resize-none px-3 py-2 text-base outline-none placeholder:text-muted-foreground md:text-sm"
      placeholder="Autoresize textarea..."
    ></textarea>
    <InputGroup.Addon align="block-end">
      <InputGroup.Button class="ms-auto" size="sm" variant="default">Submit</InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

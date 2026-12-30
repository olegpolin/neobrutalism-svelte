---
title: Button Group
description: A container that groups related buttons together with consistent styling.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import Archive from '@lucide/svelte/icons/archive';
  import ArrowLeft from '@lucide/svelte/icons/arrow-left';
  import CalendarPlus from '@lucide/svelte/icons/calendar-plus';
  import Clock from '@lucide/svelte/icons/clock';
  import ListFilter from '@lucide/svelte/icons/list-filter';
  import MailCheck from '@lucide/svelte/icons/mail-check';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import Tag from '@lucide/svelte/icons/tag';
  import Trash from '@lucide/svelte/icons/trash';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  let label = $state('personal');
</script>

<ButtonGroup.Root>
  <ButtonGroup.Root class="hidden sm:flex">
    <Button variant="outline" size="icon" aria-label="Go Back">
      <ArrowLeft />
    </Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="outline">Archive</Button>
    <Button variant="outline">Report</Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="outline">Snooze</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="outline" size="icon" aria-label="More Options">
            <Ellipsis />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end" class="w-48">
        <DropdownMenu.Group>
          <DropdownMenu.Item>
            <MailCheck />
            Mark as Read
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            <Archive />
            Archive
          </DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Group>
          <DropdownMenu.Item>
            <Clock />
            Snooze
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            <CalendarPlus />
            Add to Calendar
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            <ListFilter />
            Add to List
          </DropdownMenu.Item>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>
              <Tag />
              Label As...
            </DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.RadioGroup bind:value={label}>
                <DropdownMenu.RadioItem value="personal">Personal</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="work">Work</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="other">Other</DropdownMenu.RadioItem>
              </DropdownMenu.RadioGroup>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Group>
          <DropdownMenu.Item variant="destructive">
            <Trash />
            Trash
          </DropdownMenu.Item>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup.Root>
</ButtonGroup.Root>
```

## Installation

<InstallCommand name="button-group" />

## Usage

```svelte
<script lang="ts">
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root>
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## Accessibility

- The `ButtonGroup.Root` component has the `role` attribute set to `group`.
- Use `Tab` to navigate between the buttons in the group.
- Use `aria-label` or `aria-labelledby` to label the button group.

```svelte
<ButtonGroup.Root aria-label="Button group">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## ButtonGroup vs ToggleGroup

- Use the `ButtonGroup` component when you want to group buttons that perform an action.
- Use the [ToggleGroup](/docs/components/toggle-group) component when you want to group buttons that toggle a state.

## Orientation

Set the `orientation` prop to change the button group layout.

```svelte run
<script lang="ts">
  import Minus from '@lucide/svelte/icons/minus';
  import Plus from '@lucide/svelte/icons/plus';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root orientation="vertical" aria-label="Media controls" class="h-fit">
  <Button variant="outline" size="icon" aria-label="Add">
    <Plus />
  </Button>
  <Button variant="outline" size="icon" aria-label="Remove">
    <Minus />
  </Button>
</ButtonGroup.Root>
```

## Size

Control the size of buttons using the `size` prop on individual buttons.

```svelte run
<script lang="ts">
  import Plus from '@lucide/svelte/icons/plus';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-col items-start gap-8">
  <ButtonGroup.Root>
    <Button variant="outline" size="sm">Small</Button>
    <Button variant="outline" size="sm">Button</Button>
    <Button variant="outline" size="sm">Group</Button>
    <Button variant="outline" size="icon-sm" aria-label="Add">
      <Plus />
    </Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="outline">Default</Button>
    <Button variant="outline">Button</Button>
    <Button variant="outline">Group</Button>
    <Button variant="outline" size="icon" aria-label="Add">
      <Plus />
    </Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="outline" size="lg">Large</Button>
    <Button variant="outline" size="lg">Button</Button>
    <Button variant="outline" size="lg">Group</Button>
    <Button variant="outline" size="icon-lg" aria-label="Add">
      <Plus />
    </Button>
  </ButtonGroup.Root>
</div>
```

## Nested

Nest `ButtonGroup.Root` components to create button groups with spacing.

```svelte run
<script lang="ts">
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button variant="outline" size="icon" aria-label="Add">
      <PlusIcon />
    </Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <InputGroup.Root>
      <InputGroup.Input placeholder="Send a message..." />
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <InputGroup.Addon {...props} align="inline-end">
                <AudioLinesIcon />
              </InputGroup.Addon>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>Voice Mode</Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    </InputGroup.Root>
  </ButtonGroup.Root>
</ButtonGroup.Root>
```

## Separator

The `ButtonGroup.Separator` component visually divides buttons within a group. Buttons with a border already share a line, so a separator is optional for every variant except `ghost` and `link`.

```svelte run
<script lang="ts">
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root>
  <Button variant="secondary" size="sm">Copy</Button>
  <ButtonGroup.Separator />
  <Button variant="secondary" size="sm">Paste</Button>
</ButtonGroup.Root>
```

## Split

Create a split button group by adding two buttons separated by a `ButtonGroup.Separator`.

```svelte run
<script lang="ts">
  import Plus from '@lucide/svelte/icons/plus';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root>
  <Button variant="secondary">Button</Button>
  <ButtonGroup.Separator />
  <Button variant="secondary" size="icon" aria-label="Add">
    <Plus />
  </Button>
</ButtonGroup.Root>
```

## Input

Wrap an `Input` component with buttons.

```svelte run
<script lang="ts">
  import Search from '@lucide/svelte/icons/search';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<ButtonGroup.Root>
  <Input aria-label="Search" placeholder="Search..." />
  <Button variant="outline" aria-label="Search">
    <Search />
  </Button>
</ButtonGroup.Root>
```

## Text

Use `ButtonGroup.Text` to add a label or prefix to the group.

```svelte run
<script lang="ts">
  import LinkHorizontalIcon from '@lucide/svelte/icons/link-horizontal';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<ButtonGroup.Root class="max-w-sm">
  <ButtonGroup.Text>
    <Label for="url">https://</Label>
  </ButtonGroup.Text>
  <InputGroup.Root>
    <InputGroup.Input id="url" />
    <InputGroup.Addon align="inline-end">
      <LinkHorizontalIcon />
    </InputGroup.Addon>
  </InputGroup.Root>
  <ButtonGroup.Text>.com</ButtonGroup.Text>
</ButtonGroup.Root>
```

## Input Group

Wrap an `InputGroup` component to create complex input layouts.

```svelte run
<script lang="ts">
  import AudioLines from '@lucide/svelte/icons/audio-lines';
  import Plus from '@lucide/svelte/icons/plus';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  let voiceEnabled = $state(false);
</script>

<ButtonGroup.Root class="[--radius:9999rem]">
  <ButtonGroup.Root>
    <Button variant="outline" size="icon" aria-label="Add">
      <Plus />
    </Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <InputGroup.Root>
      <InputGroup.Input
        placeholder={voiceEnabled ? 'Record and send audio...' : 'Send a message...'}
        disabled={voiceEnabled}
      />
      <InputGroup.Addon align="inline-end">
        <Tooltip.Provider>
          <Tooltip.Root>
            <Tooltip.Trigger>
              {#snippet child({ props })}
                <InputGroup.Button
                  {...props}
                  onclick={() => (voiceEnabled = !voiceEnabled)}
                  size="icon-xs"
                  class="aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  aria-label="Voice Mode"
                  aria-pressed={voiceEnabled}
                >
                  <AudioLines />
                </InputGroup.Button>
              {/snippet}
            </Tooltip.Trigger>
            <Tooltip.Content>Voice Mode</Tooltip.Content>
          </Tooltip.Root>
        </Tooltip.Provider>
      </InputGroup.Addon>
    </InputGroup.Root>
  </ButtonGroup.Root>
</ButtonGroup.Root>
```

## Dropdown Menu

Create a split button group with a `DropdownMenu` component.

```svelte run
<script lang="ts">
  import TriangleExclamationPoint from '@lucide/svelte/icons/triangle-exclamation-point';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import Share from '@lucide/svelte/icons/share';
  import Trash from '@lucide/svelte/icons/trash';
  import UserRoundX from '@lucide/svelte/icons/user-round-x';
  import VolumeOff from '@lucide/svelte/icons/volume-off';
  import CheckIcon from '@lucide/svelte/icons/check';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup.Root>
  <Button variant="outline">Follow</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="outline" size="icon" aria-label="More Options">
          <ChevronDown />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end" class="w-auto">
      <DropdownMenu.Group>
        <DropdownMenu.Item>
          <VolumeOff />
          Mute Conversation
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <CheckIcon />
          Mark as Read
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <TriangleExclamationPoint />
          Report Conversation
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <UserRoundX />
          Block User
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <Share />
          Share Conversation
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <CopyIcon />
          Copy Conversation
        </DropdownMenu.Item>
      </DropdownMenu.Group>
      <DropdownMenu.Separator />
      <DropdownMenu.Group>
        <DropdownMenu.Item variant="destructive">
          <Trash />
          Delete Conversation
        </DropdownMenu.Item>
      </DropdownMenu.Group>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup.Root>
```

## Select

Pair with a `Select` component.

```svelte run
<script lang="ts">
  import ArrowRight from '@lucide/svelte/icons/arrow-right';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as Select from '#lib/components/ui/select/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  const CURRENCIES = [
    {
      value: '$',
      label: 'US Dollar',
    },
    {
      value: '€',
      label: 'Euro',
    },
    {
      value: '£',
      label: 'British Pound',
    },
  ];

  let currency = $state('$');
</script>

<ButtonGroup.Root class="w-full max-w-xs">
  <ButtonGroup.Root>
    <Select.Root type="single" bind:value={currency}>
      <Select.Trigger aria-label="Currency" class="font-mono">
        {currency}
      </Select.Trigger>
      <Select.Content align="start">
        <Select.Group>
          {#each CURRENCIES as currencyOption (currencyOption.value)}
            <Select.Item value={currencyOption.value}>
              {currencyOption.value}
              <span class="text-muted-foreground">{currencyOption.label}</span>
            </Select.Item>
          {/each}
        </Select.Group>
      </Select.Content>
    </Select.Root>
    <Input aria-label="Amount" placeholder="10.00" pattern="[0-9]*" />
  </ButtonGroup.Root>
  <ButtonGroup.Root>
    <Button aria-label="Send" size="icon" variant="outline">
      <ArrowRight />
    </Button>
  </ButtonGroup.Root>
</ButtonGroup.Root>
```

## Popover

Use with a `Popover` component.

```svelte run
<script lang="ts">
  import Bot from '@lucide/svelte/icons/bot';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<ButtonGroup.Root>
  <Button variant="outline"><Bot /> Copilot</Button>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="outline" size="icon" aria-label="Open Popover">
          <ChevronDown />
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Content align="end" class="rounded-xl text-sm">
      <Popover.Header>
        <Popover.Title>Start a new task with Copilot</Popover.Title>
        <Popover.Description>Describe your task in natural language.</Popover.Description>
      </Popover.Header>
      <Field.Field>
        <Field.Label for="task" class="sr-only">Task Description</Field.Label>
        <Textarea id="task" placeholder="I need to..." class="resize-none" />
        <Field.Description>Copilot will open a pull request for review.</Field.Description>
      </Field.Field>
    </Popover.Content>
  </Popover.Root>
</ButtonGroup.Root>
```

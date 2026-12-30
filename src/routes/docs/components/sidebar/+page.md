---
title: Sidebar
description: A composable, themeable and customizable sidebar component.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import BookOpenIcon from '@lucide/svelte/icons/book-open';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import GalleryVerticalEndIcon from '@lucide/svelte/icons/gallery-vertical-end';
  import MapIcon from '@lucide/svelte/icons/map';
  import Settings2Icon from '@lucide/svelte/icons/settings-2';
  import SquareTerminalIcon from '@lucide/svelte/icons/square-terminal';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sections = [
    { title: 'Playground', icon: SquareTerminalIcon, items: ['History', 'Starred', 'Settings'] },
    { title: 'Documentation', icon: BookOpenIcon, items: ['Introduction', 'Get Started'] },
    { title: 'Settings', icon: Settings2Icon, items: ['General', 'Team', 'Billing'] },
  ];

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon },
    { name: 'Travel', icon: MapIcon },
  ];
</script>

<Sidebar.Provider class="h-140 min-h-0 overflow-hidden rounded-lg border contain-layout">
  <Sidebar.Root collapsible="icon" class="h-full">
    <Sidebar.Header>
      <Sidebar.Menu>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton size="lg">
            <div
              class="flex size-8 shrink-0 items-center justify-center rounded-md border bg-primary text-primary-foreground"
            >
              <GalleryVerticalEndIcon />
            </div>
            <div class="grid flex-1 leading-tight">
              <span class="truncate font-bold">Acme Inc</span>
              <span class="truncate text-xs">Enterprise</span>
            </div>
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
      </Sidebar.Menu>
    </Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
        <Sidebar.Menu>
          {#each sections as section, index (section.title)}
            <Collapsible.Root open={index === 0} class="group/collapsible">
              {#snippet child({ props })}
                <Sidebar.MenuItem {...props}>
                  <Collapsible.Trigger>
                    {#snippet child({ props })}
                      <Sidebar.MenuButton {...props} tooltipContent={section.title}>
                        <section.icon />
                        <span>{section.title}</span>
                        <ChevronRightIcon
                          class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                        />
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Collapsible.Trigger>
                  <Collapsible.Content>
                    <Sidebar.MenuSub>
                      {#each section.items as item (item)}
                        <Sidebar.MenuSubItem>
                          <Sidebar.MenuSubButton href="#top" isActive={item === 'Starred'}>
                            <span>{item}</span>
                          </Sidebar.MenuSubButton>
                        </Sidebar.MenuSubItem>
                      {/each}
                    </Sidebar.MenuSub>
                  </Collapsible.Content>
                </Sidebar.MenuItem>
              {/snippet}
            </Collapsible.Root>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
      <Sidebar.Group class="group-data-[collapsible=icon]:hidden">
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.Menu>
          {#each projects as project (project.name)}
            <Sidebar.MenuItem>
              <Sidebar.MenuButton>
                {#snippet child({ props })}
                  <a href="#top" {...props}>
                    <project.icon />
                    <span>{project.name}</span>
                  </a>
                {/snippet}
              </Sidebar.MenuButton>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  {#snippet child({ props })}
                    <Sidebar.MenuAction showOnHover {...props}>
                      <EllipsisIcon />
                      <span class="sr-only">More</span>
                    </Sidebar.MenuAction>
                  {/snippet}
                </DropdownMenu.Trigger>
                <DropdownMenu.Content class="w-40" align="start">
                  <DropdownMenu.Item>View Project</DropdownMenu.Item>
                  <DropdownMenu.Item>Share Project</DropdownMenu.Item>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item variant="destructive">Delete Project</DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>
      <Sidebar.Menu>
        <Sidebar.MenuItem>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Sidebar.MenuButton size="lg" class="data-open:bg-sidebar-accent" {...props}>
                  <Avatar.Root class="size-8">
                    <Avatar.Image src="https://github.com/shadcn.png" alt="" />
                    <Avatar.Fallback>CN</Avatar.Fallback>
                  </Avatar.Root>
                  <div class="grid flex-1 leading-tight">
                    <span class="truncate font-bold">shadcn</span>
                    <span class="truncate text-xs">m@example.com</span>
                  </div>
                  <ChevronsUpDownIcon class="ml-auto" />
                </Sidebar.MenuButton>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content side="top" class="min-w-56">
              <DropdownMenu.Item>Account</DropdownMenu.Item>
              <DropdownMenu.Item>Billing</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item>Log out</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Sidebar.MenuItem>
      </Sidebar.Menu>
    </Sidebar.Footer>
    <Sidebar.Rail />
  </Sidebar.Root>
  <div class="min-w-0 flex-1 p-2">
    <Sidebar.Trigger />
  </div>
</Sidebar.Provider>
```

## Installation

<InstallCommand name="sidebar" />

## Usage

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from '#lib/components/app-sidebar.svelte';

  let { children } = $props();
</script>

<Sidebar.Provider>
  <AppSidebar />
  <main>
    <Sidebar.Trigger />
    {@render children?.()}
  </main>
</Sidebar.Provider>
```

```svelte title="src/lib/components/app-sidebar.svelte"
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Root>
  <Sidebar.Header />
  <Sidebar.Content>
    <Sidebar.Group />
    <Sidebar.Group />
  </Sidebar.Content>
  <Sidebar.Footer />
</Sidebar.Root>
```

```svelte run
<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import HouseIcon from '@lucide/svelte/icons/house';
  import InboxIcon from '@lucide/svelte/icons/inbox';
  import SearchIcon from '@lucide/svelte/icons/search';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const items = [
    { title: 'Home', icon: HouseIcon },
    { title: 'Inbox', icon: InboxIcon },
    { title: 'Calendar', icon: CalendarIcon },
    { title: 'Search', icon: SearchIcon },
    { title: 'Settings', icon: SettingsIcon },
  ];
</script>

<Sidebar.Provider class="h-96 min-h-0 overflow-hidden rounded-lg border contain-layout">
  <Sidebar.Root class="h-full">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Application</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each items as item (item.title)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton isActive={item.title === 'Inbox'}>
                  {#snippet child({ props })}
                    <a href="#top" {...props}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
  <div class="flex-1 p-2">
    <Sidebar.Trigger />
  </div>
</Sidebar.Provider>
```

## Structure

- **Sidebar.Provider** — Handles collapsible state and provides sidebar context to child components.
- **Sidebar.Root** — The main collapsible sidebar panel.
- **Sidebar.Header** — Sticky at the top; use for branding, titles, or workspace switchers.
- **Sidebar.Footer** — Sticky at the bottom; use for user menus, settings, or actions.
- **Sidebar.Content** — Scrollable region between the header and footer.
- **Sidebar.Group** — Groups related navigation with optional label, action, and content areas.
- **Sidebar.Menu** / **Sidebar.MenuItem** — Menu structure for links, badges, actions, and nested submenus.
- **Sidebar.Rail** — A thin strip on the edge that toggles the sidebar.
- **Sidebar.Inset** — Wraps main content when using the `inset` variant.
- **Sidebar.Trigger** — Control that toggles the sidebar open or collapsed.

## Sidebar.Provider

The `Sidebar.Provider` component is used to provide the sidebar context to the `Sidebar.Root` component. You should always wrap your application in a `Sidebar.Provider` component.

### Props

<div class="typeset-scroll">

| Name           | Type                      | Description                                                                                                                             |
| -------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `open`         | `boolean`                 | Open state of the sidebar (bindable).                                                                                                   |
| `onOpenChange` | `(open: boolean) => void` | A callback fired _after_ the open state of the sidebar changes if uncontrolled, and _before_ the sidebar opens or closes if controlled. |

</div>

### Width

If you have a single sidebar in your application, you can use the `SIDEBAR_WIDTH` and `SIDEBAR_WIDTH_MOBILE` constants in `constants.ts` to set the width of the sidebar.

```ts title="src/lib/components/ui/sidebar/constants.ts"
export const SIDEBAR_WIDTH = '16rem';
export const SIDEBAR_WIDTH_MOBILE = '18rem';
```

For multiple sidebars in your application, you can use the `--sidebar-width` CSS variable in the `style` prop.

```svelte
<Sidebar.Provider style="--sidebar-width: 20rem;">
  <Sidebar.Root />
</Sidebar.Provider>
```

### Keyboard Shortcut

To trigger the sidebar, you use the `cmd+b` keyboard shortcut on Mac and `ctrl+b` on Windows.

```ts title="src/lib/components/ui/sidebar/constants.ts"
export const SIDEBAR_KEYBOARD_SHORTCUT = 'b';
```

## Sidebar.Root

The main `Sidebar.Root` component used to render a collapsible sidebar.

### Props

<div class="typeset-scroll">

| Property      | Type                              | Description                       |
| ------------- | --------------------------------- | --------------------------------- |
| `side`        | `left` or `right`                 | The side of the sidebar.          |
| `variant`     | `sidebar`, `floating`, or `inset` | The variant of the sidebar.       |
| `collapsible` | `offcanvas`, `icon`, or `none`    | Collapsible state of the sidebar. |

</div>

<div class="typeset-scroll">

| Prop        | Description                                                  |
| ----------- | ------------------------------------------------------------ |
| `offcanvas` | A collapsible sidebar that slides in from the left or right. |
| `icon`      | A sidebar that collapses to icons.                           |
| `none`      | A non-collapsible sidebar.                                   |

</div>

**Note:** If you use the `inset` variant, remember to wrap your main content in a `Sidebar.Inset` component.

```svelte
<Sidebar.Provider>
  <Sidebar.Root variant="inset" />
  <Sidebar.Inset>
    <main>
      {@render children?.()}
    </main>
  </Sidebar.Inset>
</Sidebar.Provider>
```

### Variants

Use `variant` to choose between a sidebar with a line towards the content, a floating card and an inset layout.

```svelte run
<script lang="ts">
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import HouseIcon from '@lucide/svelte/icons/house';
  import InboxIcon from '@lucide/svelte/icons/inbox';
  import SearchIcon from '@lucide/svelte/icons/search';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const items = [
    { title: 'Home', icon: HouseIcon },
    { title: 'Inbox', icon: InboxIcon },
    { title: 'Calendar', icon: CalendarIcon },
    { title: 'Search', icon: SearchIcon },
    { title: 'Settings', icon: SettingsIcon },
  ];

  let variant = $state<'sidebar' | 'floating' | 'inset'>('floating');
</script>

<Sidebar.Provider class="h-96 min-h-0 overflow-hidden rounded-lg border contain-layout">
  <Sidebar.Root class="h-full" {variant} collapsible="icon">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          {#each items as item (item.title)}
            <Sidebar.MenuItem>
              <Sidebar.MenuButton isActive={item.title === 'Inbox'}>
                {#snippet child({ props })}
                  <a href="#top" {...props}>
                    <item.icon />
                    <span>{item.title}</span>
                  </a>
                {/snippet}
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
  <Sidebar.Inset>
    <div class="flex flex-wrap items-center gap-2 p-2">
      <Sidebar.Trigger />
      <ToggleGroup.Root
        type="single"
        aria-label="Variant"
        bind:value={() => variant, (value) => (variant = value || variant)}
      >
        <ToggleGroup.Item value="sidebar">sidebar</ToggleGroup.Item>
        <ToggleGroup.Item value="floating">floating</ToggleGroup.Item>
        <ToggleGroup.Item value="inset">inset</ToggleGroup.Item>
      </ToggleGroup.Root>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
```

## useSidebar

The `useSidebar` function is used to control the sidebar. It returns a reactive class instance, so it _cannot_ be destructured. Additionally, it must be called during the lifecycle of the component.

```svelte
<script lang="ts">
  import { useSidebar } from '#lib/components/ui/sidebar/index.js';

  const sidebar = useSidebar();

  sidebar.state;
  sidebar.open;
  sidebar.setOpen(true);
  sidebar.openMobile;
  sidebar.setOpenMobile(true);
  sidebar.isMobile;
  sidebar.toggle();
</script>
```

<div class="typeset-scroll">

| Property        | Type                      | Description                                   |
| --------------- | ------------------------- | --------------------------------------------- |
| `state`         | `expanded` or `collapsed` | The current state of the sidebar.             |
| `open`          | `boolean`                 | Whether the sidebar is open.                  |
| `setOpen`       | `(open: boolean) => void` | Sets the open state of the sidebar.           |
| `openMobile`    | `boolean`                 | Whether the sidebar is open on mobile.        |
| `setOpenMobile` | `(open: boolean) => void` | Sets the open state of the sidebar on mobile. |
| `isMobile`      | `boolean`                 | Whether the sidebar is on mobile.             |
| `toggle`        | `() => void`              | Toggles the sidebar. Desktop and mobile.      |

</div>

## Sidebar.Header

Use the `Sidebar.Header` component to add a sticky header to the sidebar.

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider class="h-96 min-h-0 overflow-hidden rounded-lg border contain-layout">
  <Sidebar.Root class="h-full">
    <Sidebar.Header>
      <Sidebar.Menu>
        <Sidebar.MenuItem>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Sidebar.MenuButton {...props}>
                  Select Workspace
                  <ChevronDownIcon class="ml-auto" />
                </Sidebar.MenuButton>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content class="w-(--bits-dropdown-menu-anchor-width)">
              <DropdownMenu.Item>Acme Inc</DropdownMenu.Item>
              <DropdownMenu.Item>Acme Corp.</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Sidebar.MenuItem>
      </Sidebar.Menu>
    </Sidebar.Header>
  </Sidebar.Root>
  <div class="flex-1 p-2">
    <Sidebar.Trigger />
  </div>
</Sidebar.Provider>
```

## Sidebar.Footer

Use the `Sidebar.Footer` component to add a sticky footer to the sidebar.

```svelte run
<script lang="ts">
  import ChevronUpIcon from '@lucide/svelte/icons/chevron-up';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider class="h-96 min-h-0 overflow-hidden rounded-lg border contain-layout">
  <Sidebar.Root class="h-full">
    <Sidebar.Content />
    <Sidebar.Footer>
      <Sidebar.Menu>
        <Sidebar.MenuItem>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Sidebar.MenuButton {...props}>
                  Username
                  <ChevronUpIcon class="ml-auto" />
                </Sidebar.MenuButton>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content side="top" class="w-(--bits-dropdown-menu-anchor-width)">
              <DropdownMenu.Item>Account</DropdownMenu.Item>
              <DropdownMenu.Item>Billing</DropdownMenu.Item>
              <DropdownMenu.Item>Sign out</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Sidebar.MenuItem>
      </Sidebar.Menu>
    </Sidebar.Footer>
  </Sidebar.Root>
  <div class="flex-1 p-2">
    <Sidebar.Trigger />
  </div>
</Sidebar.Provider>
```

## Sidebar.Content

The `Sidebar.Content` component is used to wrap the content of the sidebar. This is where you add your `Sidebar.Group` components. It is scrollable.

```svelte
<Sidebar.Root>
  <Sidebar.Content>
    <Sidebar.Group />
    <Sidebar.Group />
  </Sidebar.Content>
</Sidebar.Root>
```

## Sidebar.Group

Use the `Sidebar.Group` component to create a section within the sidebar.

A `Sidebar.Group` has a `Sidebar.GroupLabel`, a `Sidebar.GroupContent` and an optional `Sidebar.GroupAction`.

```svelte run
<script lang="ts">
  import LifeBuoyIcon from '@lucide/svelte/icons/life-buoy';
  import SendIcon from '@lucide/svelte/icons/send';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Help</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton>
                <LifeBuoyIcon />
                <span>Support</span>
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton>
                <SendIcon />
                <span>Feedback</span>
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

Use `Sidebar.GroupAction` to add a button to the group.

```svelte run
<script lang="ts">
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import MapIcon from '@lucide/svelte/icons/map';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { toast } from 'svelte-sonner';

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon },
    { name: 'Sales & Marketing', icon: ChartPieIcon },
    { name: 'Travel', icon: MapIcon },
  ];
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.GroupAction
          title="Add project"
          onclick={() => toast('You clicked the group action')}
        >
          <PlusIcon />
          <span class="sr-only">Add project</span>
        </Sidebar.GroupAction>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each projects as project (project.name)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>
                  {#snippet child({ props })}
                    <a href="#top" {...props}>
                      <project.icon />
                      <span>{project.name}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

To make a `Sidebar.Group` collapsible, wrap it in a `Collapsible`.

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import LifeBuoyIcon from '@lucide/svelte/icons/life-buoy';
  import SendIcon from '@lucide/svelte/icons/send';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Collapsible.Root open class="group/collapsible">
        <Sidebar.Group>
          <Sidebar.GroupLabel class="hover:bg-sidebar-accent">
            {#snippet child({ props })}
              <Collapsible.Trigger {...props}>
                Help
                <ChevronDownIcon
                  class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180"
                />
              </Collapsible.Trigger>
            {/snippet}
          </Sidebar.GroupLabel>
          <Collapsible.Content>
            <Sidebar.GroupContent>
              <Sidebar.Menu>
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton>
                    <LifeBuoyIcon />
                    <span>Support</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton>
                    <SendIcon />
                    <span>Feedback</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.GroupContent>
          </Collapsible.Content>
        </Sidebar.Group>
      </Collapsible.Root>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

## Sidebar.Menu

The `Sidebar.Menu` component is used for building a menu within a `Sidebar.Group`.

```svelte run
<script lang="ts">
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import MapIcon from '@lucide/svelte/icons/map';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon },
    { name: 'Sales & Marketing', icon: ChartPieIcon },
    { name: 'Travel', icon: MapIcon },
  ];
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each projects as project, index (project.name)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton isActive={index === 0}>
                  {#snippet child({ props })}
                    <a href="#top" {...props}>
                      <project.icon />
                      <span>{project.name}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

## Sidebar.MenuButton

The `Sidebar.MenuButton` component is used to render a menu button within a `Sidebar.MenuItem`.

By default, the `Sidebar.MenuButton` renders a button but you can use the `child` snippet to render a different element such as an `<a>` tag.

Use the `isActive` prop to mark a menu item as active.

```svelte
<Sidebar.MenuButton isActive>
  {#snippet child({ props })}
    <a href="#top" {...props}>Home</a>
  {/snippet}
</Sidebar.MenuButton>
```

## Sidebar.MenuAction

The `Sidebar.MenuAction` component is used to render a menu action within a `Sidebar.MenuItem`.

```svelte run
<script lang="ts">
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import MapIcon from '@lucide/svelte/icons/map';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon },
    { name: 'Sales & Marketing', icon: ChartPieIcon },
    { name: 'Travel', icon: MapIcon },
  ];
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each projects as project, index (project.name)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton isActive={index === 0}>
                  {#snippet child({ props })}
                    <a href="#top" {...props}>
                      <project.icon />
                      <span>{project.name}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    {#snippet child({ props })}
                      <Sidebar.MenuAction {...props}>
                        <EllipsisIcon />
                        <span class="sr-only">More</span>
                      </Sidebar.MenuAction>
                    {/snippet}
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content class="w-40" align="start">
                    <DropdownMenu.Item>Edit Project</DropdownMenu.Item>
                    <DropdownMenu.Item>Delete Project</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

## Sidebar.MenuSub

The `Sidebar.MenuSub` component is used to render a submenu within a `Sidebar.Menu`.

```svelte run
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sections = [
    { title: 'Getting Started', items: ['Installation', 'Project Structure'] },
    { title: 'Build Your Application', items: ['Routing', 'Data Fetching', 'Rendering'] },
    { title: 'Architecture', items: ['Accessibility', 'Supported Browsers'] },
  ];
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          {#each sections as section (section.title)}
            <Sidebar.MenuItem>
              <Sidebar.MenuButton>
                {#snippet child({ props })}
                  <a href="#top" {...props}>{section.title}</a>
                {/snippet}
              </Sidebar.MenuButton>
              <Sidebar.MenuSub>
                {#each section.items as item (item)}
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton href="#top" isActive={item === 'Data Fetching'}>
                      <span>{item}</span>
                    </Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                {/each}
              </Sidebar.MenuSub>
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

To make it collapsible, wrap the `Sidebar.MenuItem` in a `Collapsible`.

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sections = [
    { title: 'Getting Started', items: ['Installation', 'Project Structure'] },
    { title: 'Build Your Application', items: ['Routing', 'Data Fetching', 'Rendering'] },
    { title: 'Architecture', items: ['Accessibility', 'Supported Browsers'] },
  ];
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          {#each sections as section, index (section.title)}
            <Collapsible.Root open={index === 1} class="group/collapsible">
              {#snippet child({ props })}
                <Sidebar.MenuItem {...props}>
                  <Collapsible.Trigger>
                    {#snippet child({ props })}
                      <Sidebar.MenuButton {...props}>
                        <span>{section.title}</span>
                        <ChevronRightIcon
                          class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                        />
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Collapsible.Trigger>
                  <Collapsible.Content>
                    <Sidebar.MenuSub>
                      {#each section.items as item (item)}
                        <Sidebar.MenuSubItem>
                          <Sidebar.MenuSubButton href="#top" isActive={item === 'Data Fetching'}>
                            <span>{item}</span>
                          </Sidebar.MenuSubButton>
                        </Sidebar.MenuSubItem>
                      {/each}
                    </Sidebar.MenuSub>
                  </Collapsible.Content>
                </Sidebar.MenuItem>
              {/snippet}
            </Collapsible.Root>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

## Sidebar.MenuBadge

The `Sidebar.MenuBadge` component is used to render a badge within a `Sidebar.MenuItem`.

```svelte run
<script lang="ts">
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import MapIcon from '@lucide/svelte/icons/map';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon, badge: 24 },
    { name: 'Sales & Marketing', icon: ChartPieIcon, badge: 12 },
    { name: 'Travel', icon: MapIcon, badge: 3 },
  ];
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each projects as project, index (project.name)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton isActive={index === 0}>
                  {#snippet child({ props })}
                    <a href="#top" {...props}>
                      <project.icon />
                      <span>{project.name}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
                <Sidebar.MenuBadge>{project.badge}</Sidebar.MenuBadge>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

## Sidebar.MenuSkeleton

The `Sidebar.MenuSkeleton` component is used to render a skeleton for a `Sidebar.Menu`.

```svelte run
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider class="min-h-0 justify-center">
  <Sidebar.Root collapsible="none" class="rounded-lg border">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          {#each { length: 5 }, index (index)}
            <Sidebar.MenuItem>
              <Sidebar.MenuSkeleton showIcon />
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</Sidebar.Provider>
```

## Sidebar.Trigger

Use the `Sidebar.Trigger` component to render a button that toggles the sidebar. For your own button, use `useSidebar`:

```svelte
<script lang="ts">
  import { useSidebar } from '#lib/components/ui/sidebar/index.js';

  const sidebar = useSidebar();
</script>

<button onclick={() => sidebar.toggle()}>Toggle Sidebar</button>
```

## Sidebar.Rail

The `Sidebar.Rail` component is used to render a rail within a `Sidebar.Root`. This rail can be used to toggle the sidebar.

```svelte
<Sidebar.Root>
  <Sidebar.Header />
  <Sidebar.Content>
    <Sidebar.Group />
  </Sidebar.Content>
  <Sidebar.Footer />
  <Sidebar.Rail />
</Sidebar.Root>
```

## Controlled Sidebar

Use `bind:open` to control the sidebar on large screens. On phones it opens with `Sidebar.Trigger` or `useSidebar().setOpenMobile`.

```svelte run
<script lang="ts">
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import FrameIcon from '@lucide/svelte/icons/frame';
  import MapIcon from '@lucide/svelte/icons/map';
  import PanelLeftCloseIcon from '@lucide/svelte/icons/panel-left-close';
  import PanelLeftOpenIcon from '@lucide/svelte/icons/panel-left-open';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const projects = [
    { name: 'Design Engineering', icon: FrameIcon },
    { name: 'Sales & Marketing', icon: ChartPieIcon },
    { name: 'Travel', icon: MapIcon },
  ];

  let open = $state(true);
</script>

<Sidebar.Provider bind:open class="h-96 min-h-0 overflow-hidden rounded-lg border contain-layout">
  <Sidebar.Root class="h-full">
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each projects as project (project.name)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>
                  {#snippet child({ props })}
                    <a href="#top" {...props}>
                      <project.icon />
                      <span>{project.name}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
  <div class="flex-1 p-4">
    <Button size="sm" variant="outline" onclick={() => (open = !open)}>
      {#if open}
        <PanelLeftCloseIcon />
      {:else}
        <PanelLeftOpenIcon />
      {/if}
      {open ? 'Close' : 'Open'} sidebar
    </Button>
  </div>
</Sidebar.Provider>
```

## Theming

The sidebar has its own CSS variables. They point to the main tokens, so it follows the theme. Set them to give the sidebar its own colors.

```css
:root {
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--muted);
  --sidebar-accent-foreground: var(--foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
}
```

## Styling

Here are some tips for styling the sidebar based on different states.

```svelte
<Sidebar.Root collapsible="icon">
  <Sidebar.Content>
    <Sidebar.Group class="group-data-[collapsible=icon]:hidden" />
  </Sidebar.Content>
</Sidebar.Root>
```

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton />
  <Sidebar.MenuAction class="peer-data-[active=true]/menu-button:opacity-100" />
</Sidebar.MenuItem>
```

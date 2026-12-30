---
title: Trace
description: The building block for reasoning, tool calls, sources and more.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import CircleExclamationPointIcon from '@lucide/svelte/icons/circle-exclamation-point';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  const commands = [
    { command: 'pnpm --version', output: '10.18.0' },
    { command: 'git diff --stat HEAD~1', output: 'package.json | 2 +-\n1 file changed' },
    {
      command: 'pnpm install --frozen-lockfile',
      output: 'ERR_PNPM_OUTDATED_LOCKFILE  pnpm-lock.yaml is not up to date with package.json',
      failed: true,
    },
  ];

  const sources = [
    { title: 'pnpm install', url: 'https://pnpm.io/cli/install#--frozen-lockfile' },
    { title: 'Continuous Integration', url: 'https://pnpm.io/continuous-integration' },
  ];

  const total = commands.length + 1;

  let step = $state(total);
  let interval: ReturnType<typeof setInterval> | undefined;

  function replay() {
    step = 0;
    interval = setInterval(() => {
      step += 1;

      if (step === total) {
        clearInterval(interval);
      }
    }, 1200);
  }

  onDestroy(() => clearInterval(interval));
</script>

<div class="flex min-h-80 w-full max-w-sm flex-col items-start gap-4 text-sm">
  <Trace.Root>
    {#each commands.slice(0, step + 1) as { command, output, failed }, index (command)}
      {#if index === step}
        <Trace.Line status="running">
          <Trace.Icon><Spinner /></Trace.Icon>
          <Trace.Title>Running {command}</Trace.Title>
        </Trace.Line>
      {:else}
        <Trace.Collapsible open={failed}>
          <Trace.CollapsibleTrigger>
            <Trace.Line status={failed ? 'error' : undefined}>
              <Trace.Icon>
                {#if failed}
                  <CircleExclamationPointIcon />
                {:else}
                  <CircleCheckIcon />
                {/if}
              </Trace.Icon>
              <Trace.Title>{failed ? 'Failed to run' : 'Ran'} {command}</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CodeBlock.Root size="sm" variant={failed ? 'destructive' : 'default'}>
              <CodeBlock.Content wrap code={output} />
            </CodeBlock.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      {/if}
    {/each}
    {#if step >= commands.length}
      <Trace.Collapsible>
        <Trace.CollapsibleTrigger>
          <Trace.Line status={step < total ? 'running' : undefined}>
            <Trace.Icon><GlobeIcon /></Trace.Icon>
            <Trace.Title>{step < total ? 'Reading' : 'Read'} {sources.length} sources</Trace.Title>
          </Trace.Line>
        </Trace.CollapsibleTrigger>
        <Trace.CollapsibleContent>
          <Trace.Root>
            {#each sources as source (source.url)}
              <a href={source.url} target="_blank" rel="noreferrer">
                <Trace.Line>
                  <Trace.Title class="relative">
                    {source.title}
                    <span class="sr-only">(opens in a new tab)</span>
                  </Trace.Title>
                  <Trace.Icon><ArrowUpRightIcon /></Trace.Icon>
                </Trace.Line>
              </a>
            {/each}
          </Trace.Root>
        </Trace.CollapsibleContent>
      </Trace.Collapsible>
    {/if}
  </Trace.Root>
  {#if step === total}
    <p>
      The last commit changed package.json but not the lockfile. Run pnpm install and commit
      pnpm-lock.yaml.
    </p>
    <Button variant="outline" size="sm" class="mt-auto" onclick={replay}>
      <RotateCcwIcon />
      Replay
    </Button>
  {/if}
</div>
```

`Trace` is a list of lines. Each line has an icon, a title, and an optional description and status. A line can expand to show more detail, link to a page, or open a dialog or sheet.

Every line has the same shape, so reasoning, tool calls, sources and plans built from `Trace` look and behave the same.

Use `Trace` for the steps of a longer task, like running a command, searching or editing a file. Use [Message](/docs/components/message) for its reply, and [Marker](/docs/components/marker) for notes and dividers between turns.

## Installation

<InstallCommand name="trace" />

## Usage

Use a `Trace.Line` for a single step:

```svelte
<script lang="ts">
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root>
  <Trace.Line>
    <Trace.Icon>
      <SearchIcon />
    </Trace.Icon>
    <Trace.Title>Searched for minimumReleaseAge</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

Wrap the line in a `Trace.Collapsible` to show more detail when it expands:

```svelte
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran node --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>v24.18.0</Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Composition

Use the following composition to build a trace line:

```
Trace.Root
└── Trace.Line
    ├── Trace.Icon
    ├── Trace.Title
    ├── Trace.Description
    └── Trace.Icon
```

Wrap the line in a `Trace.Collapsible` to show more detail when it expands:

```
Trace.Root
└── Trace.Collapsible
    ├── Trace.CollapsibleTrigger
    │   └── Trace.Line
    └── Trace.CollapsibleContent
```

`Trace.Line` is always the line. To make a line do something, wrap it in that thing's trigger.

## Trace Line

Use a `Trace.Line` on its own for a step with no detail to show. It reads as plain text.

```svelte run
<script lang="ts">
  import GitBranchIcon from '@lucide/svelte/icons/git-branch';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <GitBranchIcon />
    </Trace.Icon>
    <Trace.Title>Created branch fix/frozen-lockfile</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

## Status

Set `status` on `Trace.Line` when a step is running, has failed or hasn't started yet.

```svelte run
<script lang="ts">
  import CircleIcon from '@lucide/svelte/icons/circle';
  import CircleExclamationPointIcon from '@lucide/svelte/icons/circle-exclamation-point';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import LoaderCircleIcon from '@lucide/svelte/icons/loader-circle';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <CircleCheckIcon />
    </Trace.Icon>
    <Trace.Title>Ran pnpm install</Trace.Title>
  </Trace.Line>
  <Trace.Line status="error">
    <Trace.Icon>
      <CircleExclamationPointIcon />
    </Trace.Icon>
    <Trace.Title>Failed to run pnpm lint</Trace.Title>
  </Trace.Line>
  <Trace.Line status="running">
    <Trace.Icon>
      <LoaderCircleIcon class="animate-spin" />
    </Trace.Icon>
    <Trace.Title>Running pnpm build</Trace.Title>
  </Trace.Line>
  <Trace.Line status="pending">
    <Trace.Icon>
      <CircleIcon />
    </Trace.Icon>
    <Trace.Title>Run pnpm test</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

<div class="typeset-scroll">

| Status      | Use for                                                                       |
| ----------- | ----------------------------------------------------------------------------- |
| none        | Work that is done: "Ran pnpm install".                                        |
| `"error"`   | Work that failed. Say so in the title: "Failed to run pnpm lint".             |
| `"running"` | Work in progress. Write the title in the present tense: "Running pnpm build". |
| `"pending"` | Work that has not started, such as a plan step: "Run pnpm test".              |

</div>

## Description

Put secondary text such as a diff stat, a duration or a count in a `Trace.Description` after the `Trace.Title`. It does not truncate.

```svelte run
<script lang="ts">
  import FilePenIcon from '@lucide/svelte/icons/file-pen';
  import SearchIcon from '@lucide/svelte/icons/search';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <FilePenIcon />
    </Trace.Icon>
    <Trace.Title>Edited components/settings/notification-preferences-form.svelte</Trace.Title>
    <Trace.Description class="font-mono">+48 −12</Trace.Description>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <TerminalIcon />
    </Trace.Icon>
    <Trace.Title>Ran pnpm test</Trace.Title>
    <Trace.Description>14s</Trace.Description>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <SearchIcon />
    </Trace.Icon>
    <Trace.Title>Searched for useSidebar</Trace.Title>
    <Trace.Description>8 results</Trace.Description>
  </Trace.Line>
</Trace.Root>
```

## Collapsible

Wrap the line in a `Trace.Collapsible` to show more detail when it expands. Put the `Trace.Line` inside `Trace.CollapsibleTrigger` and the detail in `Trace.CollapsibleContent`.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const output = '$ node --version\nv24.18.0';
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran node --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={output} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Open State

Rows start closed. Bind `open` on `Trace.Collapsible` to start open or to control a row.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  let open = $state(false);

  const nodeOutput = '$ node --version\nv24.18.0';
  const pnpmOutput = '$ pnpm --version\n10.33.4';
</script>

<div class="flex w-full max-w-sm flex-col items-start gap-4">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran node --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={nodeOutput} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible bind:open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran pnpm --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={pnpmOutput} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Button variant="outline" size="sm" onclick={() => (open = !open)}>
    {open ? 'Hide' : 'Show'} the pnpm output
  </Button>
</div>
```

To open a row while it streams and let the reader's click win, pass `open ?? running`.

```svelte
<script lang="ts">
  let open = $state<boolean>();
</script>

<Trace.Collapsible open={open ?? running} onOpenChange={(value) => (open = value)}>
  <Trace.CollapsibleTrigger>
    <Trace.Line status={running ? 'running' : undefined}>…</Trace.Line>
  </Trace.CollapsibleTrigger>
  <Trace.CollapsibleContent>{text}</Trace.CollapsibleContent>
</Trace.Collapsible>
```

## Link

Wrap the `Trace.Line` in an anchor. For a new tab, use an arrow-up-right icon and sr-only "(opens in a new tab)".

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <a href="#link">
    <Trace.Line>
      <Trace.Icon>
        <FileTextIcon />
      </Trace.Icon>
      <Trace.Title>Read src/lib/navigation.ts</Trace.Title>
      <Trace.Icon>
        <ChevronRightIcon />
      </Trace.Icon>
    </Trace.Line>
  </a>
  <a href="https://docs.astro.build/en/install-and-setup/" target="_blank" rel="noreferrer">
    <Trace.Line>
      <Trace.Icon>
        <GlobeIcon />
      </Trace.Icon>
      <Trace.Title class="relative">
        Install Astro | docs.astro.build
        <span class="sr-only">(opens in a new tab)</span>
      </Trace.Title>
      <Trace.Icon>
        <ArrowUpRightIcon />
      </Trace.Icon>
    </Trace.Line>
  </a>
</Trace.Root>
```

```svelte
<a href="https://docs.astro.build" target="_blank" rel="noreferrer">
  <Trace.Line>
    <Trace.Title class="relative">
      Install Astro
      <span class="sr-only">(opens in a new tab)</span>
    </Trace.Title>
    <Trace.Icon>
      <ArrowUpRightIcon />
    </Trace.Icon>
  </Trace.Line>
</a>
```

## Dialog

Wrap the `Trace.Line` in the dialog's trigger. The dialog owns its open state, Escape and focus return.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const results = [
    {
      title: 'Caching build outputs',
      url: 'https://nextjs.org/docs/app/guides/caching',
    },
    {
      title: 'Image optimization reference',
      url: 'https://nextjs.org/docs/app/api-reference/components/image',
    },
    {
      title: 'Deploy hooks and cache keys',
      url: 'https://vercel.com/docs/deploy-hooks',
    },
  ];
</script>

<Trace.Root class="max-w-sm">
  <Dialog.Root>
    <Dialog.Trigger>
      <Trace.Line>
        <Trace.Icon>
          <GlobeIcon />
        </Trace.Icon>
        <Trace.Title>Searched the web for cache keys</Trace.Title>
        <Trace.Icon>
          <ChevronRightIcon />
        </Trace.Icon>
      </Trace.Line>
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>Searched the web for cache keys</Dialog.Title>
        <Dialog.Description>Three results were used in the response.</Dialog.Description>
      </Dialog.Header>
      <Trace.Root>
        {#each results as result, index (index)}
          <a href={result.url} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Icon>
                <GlobeIcon />
              </Trace.Icon>
              <Trace.Title class="relative">
                {result.title}
                <span class="sr-only">(opens in a new tab)</span>
              </Trace.Title>
              <Trace.Icon>
                <ArrowUpRightIcon />
              </Trace.Icon>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Dialog.Content>
  </Dialog.Root>
</Trace.Root>
```

```svelte
<Dialog.Root>
  <Dialog.Trigger>
    <Trace.Line>
      <Trace.Title>Searched the web for cache keys</Trace.Title>
      <Trace.Icon>
        <ChevronRightIcon />
      </Trace.Icon>
    </Trace.Line>
  </Dialog.Trigger>
  <Dialog.Content>…</Dialog.Content>
</Dialog.Root>
```

## Sheet

The same shape as the dialog. Drawer and Popover work the same way.

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FolderSearchIcon from '@lucide/svelte/icons/folder-search';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Sheet.Root>
    <Sheet.Trigger>
      <Trace.Line>
        <Trace.Icon>
          <FolderSearchIcon />
        </Trace.Icon>
        <Trace.Title>Explored 4 files</Trace.Title>
        <Trace.Icon>
          <ChevronRightIcon />
        </Trace.Icon>
      </Trace.Line>
    </Sheet.Trigger>
    <Sheet.Content>
      <Sheet.Header>
        <Sheet.Title>Explored 4 files</Sheet.Title>
        <Sheet.Description>Files read while preparing the response.</Sheet.Description>
      </Sheet.Header>
      <ul class="flex flex-col gap-2 px-4 font-mono text-xs">
        <li>src/lib/navigation.ts</li>
        <li>src/lib/config.ts</li>
        <li>vite.config.ts</li>
        <li>package.json</li>
      </ul>
    </Sheet.Content>
  </Sheet.Root>
</Trace.Root>
```

## Group

Put rows that sit next to each other in a `Trace.Root`. It also styles any trigger or link that wraps a `Trace.Line`.

```svelte run
<script lang="ts">
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import SearchIcon from '@lucide/svelte/icons/search';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <SearchIcon />
    </Trace.Icon>
    <Trace.Title>Searched for minimumReleaseAge</Trace.Title>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <FileTextIcon />
    </Trace.Icon>
    <Trace.Title>Read pnpm-workspace.yaml</Trace.Title>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <TerminalIcon />
    </Trace.Icon>
    <Trace.Title>Ran pnpm install</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

## Sources

A collapsible row whose detail is a `Trace.Root` of link rows.

```svelte run
<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const sources = [
    {
      title: 'Install Astro | docs.astro.build',
      href: 'https://docs.astro.build/en/install-and-setup/',
    },
    {
      title: 'create-astro | npmjs.com',
      href: 'https://www.npmjs.com/package/create-astro',
    },
    {
      title: 'Settings: minimumReleaseAge | pnpm.io',
      href: 'https://pnpm.io/settings#minimumreleaseage',
    },
  ];
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <GlobeIcon />
        </Trace.Icon>
        <Trace.Title>Used {sources.length} sources</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each sources as source, index (index)}
          <a href={source.href} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Icon>
                <GlobeIcon />
              </Trace.Icon>
              <Trace.Title class="relative">
                {source.title}
                <span class="sr-only">(opens in a new tab)</span>
              </Trace.Title>
              <Trace.Icon>
                <ArrowUpRightIcon />
              </Trace.Icon>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Chain of Thought

A chain of thought is a collapsible row with step rows inside. Set the parent's status and title from its children.

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import SearchIcon from '@lucide/svelte/icons/search';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="running">
        <Trace.Title>Looking into the slow deploy</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <SearchIcon />
              </Trace.Icon>
              <Trace.Title>Searched for the checkout build log</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="flex flex-wrap gap-1.5">
            <Badge variant="secondary">vercel.com</Badge>
            <Badge variant="secondary">github.com</Badge>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <a href="#top">
          <Trace.Line>
            <Trace.Icon>
              <FileTextIcon />
            </Trace.Icon>
            <Trace.Title>Read the last twelve deploys</Trace.Title>
            <Trace.Icon>
              <ChevronRightIcon />
            </Trace.Icon>
          </Trace.Line>
        </a>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line status="running">
              <Trace.Icon>
                <SearchIcon />
              </Trace.Icon>
              <Trace.Title>Searching for the cache key</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CodeBlock.Root size="sm">
              <CodeBlock.Content wrap class="max-h-64" code="cache key image optimization" />
            </CodeBlock.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Commit

A commit is a collapsible row with a line for each changed file. Say what changed in the title, Added, Edited or Deleted, and put the line counts in the description. Each file opens its diff in a [Sheet](#sheet).

```svelte run
<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FilePenIcon from '@lucide/svelte/icons/file-pen';
  import FilePlusIcon from '@lucide/svelte/icons/file-plus';
  import GitCommitHorizontalIcon from '@lucide/svelte/icons/git-commit-horizontal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const files = [
    {
      path: 'src/routes/login/+page.ts',
      added: false,
      additions: 2,
      deletions: 2,
      diff: `@@ -3,6 +3,6 @@ import type { PageLoad } from "./$types"
 export const load: PageLoad = ({ url }) => {
   const next = url.searchParams.get("next")
-  const redirectTo =
-    next && next.startsWith("/") ? next : "/"
+  const redirectTo = safeRedirect(next)
+
   return { redirectTo }
 }`,
    },
    {
      path: 'src/lib/redirect.ts',
      added: true,
      additions: 7,
      deletions: 0,
      diff: `@@ -0,0 +1,7 @@
+export function safeRedirect(next: string | null) {
+  if (!next || !next.startsWith("/") || next.startsWith("//")) {
+    return "/"
+  }
+
+  return next
+}`,
    },
  ];

  function getVariant(line: string) {
    if (line.startsWith('+')) {
      return 'added';
    }

    if (line.startsWith('-')) {
      return 'removed';
    }

    return 'default';
  }
</script>

{#snippet diffLines(diff: string)}
  {#each diff.split('\n') as line, index (index)}
    {#if line.startsWith('@@')}
      <CodeBlock.Line class="text-muted-foreground">{line}</CodeBlock.Line>
    {:else}
      <CodeBlock.Line variant={getVariant(line)}>{line.slice(1)}</CodeBlock.Line>
    {/if}
  {/each}
{/snippet}

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <GitCommitHorizontalIcon />
        </Trace.Icon>
        <Trace.Title>Committed a1b2c3: Fix the login redirect</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each files as file (file.path)}
          <Sheet.Root>
            <Sheet.Trigger>
              <Trace.Line>
                <Trace.Icon>
                  {#if file.added}
                    <FilePlusIcon />
                  {:else}
                    <FilePenIcon />
                  {/if}
                </Trace.Icon>
                <Trace.Title>
                  {file.added ? 'Added' : 'Edited'}
                  {file.path}
                </Trace.Title>
                <Trace.Description class="font-mono">
                  +{file.additions} −{file.deletions}
                </Trace.Description>
                <Trace.Icon>
                  <ChevronRightIcon />
                </Trace.Icon>
              </Trace.Line>
            </Sheet.Trigger>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title class="font-mono">{file.path}</Sheet.Title>
                <Sheet.Description>
                  {file.additions} additions, {file.deletions} deletions
                </Sheet.Description>
              </Sheet.Header>
              <CodeBlock.Root class="mx-4 w-auto">
                <CodeBlock.Content>
                  {@render diffLines(file.diff)}
                </CodeBlock.Content>
              </CodeBlock.Root>
            </Sheet.Content>
          </Sheet.Root>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Whole Turn

Three levels: the turn, a summary, and the rows. Text between steps sits between two `Trace.Root` lists.

```svelte run
<script lang="ts">
  import BrainIcon from '@lucide/svelte/icons/brain';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Title>Worked for 2m 4s, 1 command failed</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-2">
      <Trace.Root>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <BrainIcon />
              </Trace.Icon>
              <Trace.Title>Thought</Trace.Title>
              <Trace.Description>12s</Trace.Description>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="whitespace-pre-wrap">
            I should check which package managers are installed before I scaffold anything.
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <Trace.Collapsible open>
          <Trace.CollapsibleTrigger>
            <Trace.Line status="error">
              <Trace.Icon>
                <TerminalIcon />
              </Trace.Icon>
              <Trace.Title>Ran 2 commands, 1 failed</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <Trace.Root>
              <Trace.Line>
                <Trace.Icon>
                  <TerminalIcon />
                </Trace.Icon>
                <Trace.Title>Ran node --version</Trace.Title>
              </Trace.Line>
              <Trace.Collapsible>
                <Trace.CollapsibleTrigger>
                  <Trace.Line status="error">
                    <Trace.Icon>
                      <TerminalIcon />
                    </Trace.Icon>
                    <Trace.Title>Failed to run pnpm --version</Trace.Title>
                  </Trace.Line>
                </Trace.CollapsibleTrigger>
                <Trace.CollapsibleContent>
                  <CodeBlock.Root size="sm" variant="destructive">
                    <CodeBlock.Content wrap class="max-h-64" code="command not found: pnpm" />
                  </CodeBlock.Root>
                </Trace.CollapsibleContent>
              </Trace.Collapsible>
            </Trace.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      <p class="text-sm">Node is installed and pnpm is not. Reading the docs config.</p>
      <Trace.Root>
        <a href="#top">
          <Trace.Line>
            <Trace.Icon>
              <FileTextIcon />
            </Trace.Icon>
            <Trace.Title>Read src/lib/navigation.ts</Trace.Title>
            <Trace.Icon>
              <ChevronRightIcon />
            </Trace.Icon>
          </Trace.Line>
        </a>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Reasoning

Open the row while its text streams and close it when it is done, unless the reader clicked it. See [Open State](#open-state).

```svelte run
<script lang="ts">
  import BrainIcon from '@lucide/svelte/icons/brain';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const reasoning =
    'The build log shows that install and compile finish in under a minute. Image optimization takes almost four, and it reruns on every deploy because the cache key includes the commit hash.';

  let length = $state(reasoning.length);
  const running = $derived(length < reasoning.length);
  let interval: ReturnType<typeof setInterval> | undefined;

  // The reader's choice. Until they click, the row follows `running`.
  let open = $state<boolean>();

  function replay() {
    open = undefined;
    length = 0;
    interval = setInterval(() => {
      length += 2;

      if (!running) {
        clearInterval(interval);
      }
    }, 30);
  }

  onDestroy(() => clearInterval(interval));
</script>

<div class="flex min-h-52 w-full max-w-sm flex-col items-start gap-4 text-sm">
  <Trace.Root>
    <Trace.Collapsible open={open ?? running} onOpenChange={(value) => (open = value)}>
      <Trace.CollapsibleTrigger>
        <Trace.Line status={running ? 'running' : undefined}>
          <Trace.Icon><BrainIcon /></Trace.Icon>
          <Trace.Title>{running ? 'Thinking' : 'Thought for 3s'}</Trace.Title>
        </Trace.Line>
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>{reasoning.slice(0, length)}</Trace.CollapsibleContent>
    </Trace.Collapsible>
  </Trace.Root>
  {#if !running}
    <p>Image optimization is the bottleneck. Key its cache on the image directory instead.</p>
    <Button variant="outline" size="sm" class="mt-auto" onclick={replay}>
      <RotateCcwIcon />
      Replay
    </Button>
  {/if}
</div>
```

## Tool

Show a `Trace.Line` while a tool runs, then swap it for a collapsible row with the output.

```svelte run
<script lang="ts">
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import { onDestroy } from 'svelte';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const calls = [
    { command: 'node --version', output: 'v24.18.0' },
    { command: 'npm --version', output: '11.6.2' },
    { command: 'pnpm --version', error: 'command not found: pnpm' },
  ];

  let done = $state(calls.length);
  let interval: ReturnType<typeof setInterval> | undefined;

  function replay() {
    done = 0;
    interval = setInterval(() => {
      done += 1;

      if (done === calls.length) {
        clearInterval(interval);
      }
    }, 1200);
  }

  onDestroy(() => clearInterval(interval));
</script>

<div class="flex min-h-52 w-full max-w-sm flex-col items-start gap-4 text-sm">
  <Trace.Root>
    {#each calls.slice(0, done + 1) as { command, output, error }, index (command)}
      {#if index === done}
        <Trace.Line status="running">
          <Trace.Icon><TerminalIcon /></Trace.Icon>
          <Trace.Title>Running {command}</Trace.Title>
        </Trace.Line>
      {:else}
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line status={error ? 'error' : undefined}>
              <Trace.Icon><TerminalIcon /></Trace.Icon>
              <Trace.Title>{error ? 'Failed to run' : 'Ran'} {command}</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CodeBlock.Root size="sm" variant={error ? 'destructive' : 'default'}>
              <CodeBlock.Content wrap code={error ?? output} />
            </CodeBlock.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      {/if}
    {/each}
  </Trace.Root>
  {#if done === calls.length}
    <p>Node 24 and npm 11 are installed. pnpm is not.</p>
    <Button variant="outline" size="sm" class="mt-auto" onclick={replay}>
      <RotateCcwIcon />
      Replay
    </Button>
  {/if}
</div>
```

## Accessibility

`Trace` adds no roles of its own. Each line gets its semantics from the element that wraps it.

- A `Trace.Line` on its own is a `span`. It is read as text and is not a tab stop.
- Wrap it in a `Trace.CollapsibleTrigger` and it becomes a button with `aria-expanded`. Wrap it in a link, or in the trigger for a dialog or sheet, and it takes the keyboard and focus behavior of that element.
- `Trace.Icon` is hidden from assistive tech, so `Trace.Title` is the accessible name. Write it as a sentence that says what happened, like "Edited trace.svelte", not just "trace.svelte".
- When a link opens a new tab, add "(opens in a new tab)" to the title with `sr-only`.
- Status is shown with color and motion, so put it in the title too. Write "Running pnpm build" while it runs and "Failed to run pnpm build" when it errors.
- The shimmer on a running title stops when the reader prefers reduced motion. The title still says what is happening.
- Inside a [Message Scroller](/docs/components/message-scroller), each line is announced once when it is added.
- `Trace.CollapsibleContent` mutes its text. [Code Block](/docs/components/code-block) sets its own text color.

## API Reference

### Trace.Line

One line: an icon and a title. It is a span, so it is not a button or a tab stop. Wrap it in a trigger or a link to make it do something.

<div class="typeset-scroll">

| Prop     | Type                                | Default | Description                              |
| -------- | ----------------------------------- | ------- | ---------------------------------------- |
| `status` | `"running" \| "error" \| "pending"` | -       | The state of the work the line reports.  |
| `class`  | `string`                            | -       | Additional classes to apply to the line. |

</div>

### Trace.Collapsible

A row that expands. It accepts the props of [`Collapsible`](/docs/components/collapsible).

<div class="typeset-scroll">

| Prop           | Type                      | Default | Description                             |
| -------------- | ------------------------- | ------- | --------------------------------------- |
| `open`         | `boolean`                 | `false` | The open state. Bindable.               |
| `onOpenChange` | `(open: boolean) => void` | -       | Called when the open state changes.     |
| `class`        | `string`                  | -       | Additional classes to apply to the row. |

</div>

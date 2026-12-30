---
title: Code Block
description: Displays code, terminal output and diffs with an optional header, line numbers and a copy button.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download';
  import FileCodeIcon from '@lucide/svelte/icons/file-code';
  import WrapTextIcon from '@lucide/svelte/icons/text-wrap';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `import { json } from "@sveltejs/kit"
import type { RequestHandler } from "./$types"

export const POST: RequestHandler = async ({ request, locals }) => {
  const { text } = await request.json()

  const message = await locals.db.message.create({
    text,
    author: locals.user.id,
    sentAt: new Date(),
  })

  return json(message, { status: 201 })
}`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<CodeBlock.Root class="max-w-lg">
  <CodeBlock.Header>
    <CodeBlock.Title>
      <FileCodeIcon />
      src/routes/api/messages/+server.ts
    </CodeBlock.Title>
    <CodeBlock.Actions>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Wrap lines"
        aria-pressed={wrap}
        class="aria-pressed:border-border aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        onclick={() => (wrap = !wrap)}
      >
        <WrapTextIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Download"
        onclick={() => download(code, '+server.ts')}
      >
        <DownloadIcon />
      </Button>
      <CodeBlock.CopyButton value={code} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content {wrap} lineNumbers>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line variant={index >= 6 && index <= 10 ? 'highlighted' : 'default'} code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

`CodeBlock` displays code, terminal output, logs and diffs. It has a header with a title and actions, line numbers, wrapping, diff and highlighted lines, and a small size for tool output in a [Trace](/docs/components/trace).

Syntax highlighting is optional and lives in a separate hook, so a block that only shows plain output stays small.

## Installation

<InstallCommand name="code-block" />

`code-block` also installs `useHighlightedCode` for [syntax highlighting](#syntax-highlighting).

## Usage

```svelte
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = 'added 42 packages in 3s';
</script>

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>Terminal</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={output} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content code={output} />
</CodeBlock.Root>
```

## Composition

```
CodeBlock.Root
├── CodeBlock.Header
│   ├── CodeBlock.Title
│   └── CodeBlock.Actions
│       └── CodeBlock.CopyButton
├── CodeBlock.Actions (floating, when there is no header)
├── CodeBlock.Content
│   └── CodeBlock.Line
└── CodeBlock.Footer
```

`CodeBlock.Content` takes a `code` string or a list of `CodeBlock.Line` children. Use lines when you need line variants or highlighted tokens. Each `CodeBlock.Line` takes its own `code`: a string, or the tokens of a highlighted line.

## Basic

Pass a string to the `code` prop of `CodeBlock.Content`. It renders as one text node, so it stays cheap while output streams.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ pnpm build
> vite build

✓ 412 modules transformed.

dist/index.html           0.46 kB │ gzip:  0.30 kB
dist/assets/index.css    24.18 kB │ gzip:  5.02 kB
dist/assets/index.js    142.60 kB │ gzip: 45.91 kB
✓ built in 1.24s`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

## Header

`CodeBlock.Header` holds a `CodeBlock.Title` and `CodeBlock.Actions`. `CodeBlock.CopyButton` copies its `value`.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const command = 'pnpm add zod date-fns';

  const output = `$ ${command}
Packages: +14
Progress: resolved 412, reused 398, downloaded 14, added 14, done
Done in 2.8s using pnpm v10.18.0`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={command} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

A long title truncates. To link the title to a file, wrap `CodeBlock.Title` in an anchor.

```svelte
<CodeBlock.Header>
  <a href="/files/server.ts">
    <CodeBlock.Title>src/routes/api/messages/+server.ts</CodeBlock.Title>
  </a>
</CodeBlock.Header>
```

## Actions

`CodeBlock.Actions` holds any number of buttons. For a wrap toggle, keep the state yourself and pass it to `wrap`.

```svelte run
<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download';
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import WrapTextIcon from '@lucide/svelte/icons/text-wrap';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const output = `$ pnpm lint
src/lib/message-list.svelte
  18:22  error  'messages' is possibly 'undefined'. Add a guard before calling map  @typescript-eslint/no-unsafe-call
  42:7   warning  Each block should have a key  svelte/require-each-key

✖ 2 problems (1 error, 1 warning)`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(true);
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Wrap lines"
          aria-pressed={wrap}
          class="aria-pressed:border-border aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          onclick={() => (wrap = !wrap)}
        >
          <WrapTextIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Download"
          onclick={() => download(output, 'lint.log')}
        >
          <DownloadIcon />
        </Button>
        <CodeBlock.CopyButton value={output} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {wrap} code={output} />
  </CodeBlock.Root>
</div>
```

```svelte
<script lang="ts">
  let wrap = $state(false);
</script>

<CodeBlock.Actions>
  <Button
    variant="ghost"
    size="icon-xs"
    aria-label="Wrap lines"
    aria-pressed={wrap}
    onclick={() => (wrap = !wrap)}
  >
    <WrapTextIcon />
  </Button>
  <CodeBlock.CopyButton value={output} />
</CodeBlock.Actions>
<CodeBlock.Content {wrap} code={output} />
```

## Floating Actions

Without a header, put `CodeBlock.Actions` directly inside `CodeBlock.Root`. The actions float at the top end and stay hidden until the block is hovered or focused. They always show on touch screens.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ pnpm add zod date-fns
Progress: resolved 412, reused 398, downloaded 14, added 14, done
dependencies:
+ date-fns 4.1.0
+ zod 4.1.12
Done in 2.8s using pnpm v10.18.0`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={output} />
    </CodeBlock.Actions>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

## Line Numbers

Add `lineNumbers` to `CodeBlock.Content`. A `code` string is split into lines, and the numbers are not copied with a selection.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const code = `{
  "name": "chat",
  "private": true,
  "scripts": {
    "dev": "vite dev",
    "build": "vite build"
  }
}`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Content lineNumbers {code} />
  </CodeBlock.Root>
</div>
```

## Start Line

Set `startLine` to number lines from a given line, for a snippet from the middle of a file. The gutter grows to fit the widest number.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `export async function load({ locals }) {
  if (!locals.user) {
    redirect(303, "/login")
  }

  const projects = await locals.db.project.findMany({
    where: { ownerId: locals.user.id },
    orderBy: { updatedAt: "desc" },
  })

  return { projects }
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>src/routes/projects/+page.server.ts</CodeBlock.Title>
    </CodeBlock.Header>
    <CodeBlock.Content lineNumbers startLine={995}>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Wrap

Long lines scroll by default. Add `wrap` to wrap them, which suits tool output and error messages. To let the reader toggle it, see [Actions](#actions).

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `Error: The request to https://api.example.com/v1/projects failed with status 413. The body is 12.4 MB and the limit is 10 MB. Remove some of the attachments and try again.`;
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  <CodeBlock.Root>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
  <CodeBlock.Root>
    <CodeBlock.Content wrap code={output} />
  </CodeBlock.Root>
</div>
```

## Highlighted Lines

Render each line as a `CodeBlock.Line` and set `variant="highlighted"` on the lines to call out.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const code = `export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
  ],
  server: {
    port: 5173,
  },
})`;

  const highlighted = [2, 3];
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Content lineNumbers>
      {#each code.split('\n') as line, index (index)}
        <CodeBlock.Line variant={highlighted.includes(index) ? 'highlighted' : 'default'}>
          {line}
        </CodeBlock.Line>
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Diff

Set `variant="added"` or `variant="removed"` on a `CodeBlock.Line`. Each one adds a `+` or `−` marker.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const patch = ` <ul>
   {#each users as user (user.id)}
-    <li>{user.name}</li>
+    <li class="flex gap-2">
+      <Avatar {user} />
+      {user.name}
+    </li>
   {/each}
 </ul>`;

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

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>src/lib/user-list.svelte</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={patch} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content>
      {#each patch.split('\n') as line, index (index)}
        <CodeBlock.Line variant={getVariant(line)}>{line.slice(1)}</CodeBlock.Line>
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Height

Cap the height with a `max-h-*` class on `CodeBlock.Content`. The content scrolls inside the block.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const logs = Array.from(
    { length: 40 },
    (_, index) =>
      `[${String(index + 1).padStart(2, '0')}] GET /api/chat 200 in ${12 + ((index * 7) % 40)}ms`,
  ).join('\n');
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>Logs</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={logs} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content class="max-h-48" code={logs} />
  </CodeBlock.Root>
</div>
```

## Show More

`CodeBlock.Footer` is a slot below the content. For Show More, cap the content while it is collapsed and put a ghost `xs` `Button` in the footer.

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `import { createTable } from "./table"

export function createInvoiceTable(invoices: Invoice[]) {
  return createTable({
    data: invoices,
    columns: [
      { id: "number", header: "Invoice" },
      { id: "customer", header: "Customer" },
      { id: "status", header: "Status" },
      { id: "amount", header: "Amount", align: "end" },
    ],
    sort: { id: "number", direction: "desc" },
    search: ["number", "customer"],
    pageSize: 20,
    selectable: true,
    onSelect(rows) {
      console.log(rows.length, "invoices selected")
    },
    empty: "No invoices found.",
  })
}`;

  const id = $props.id();

  let expanded = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<CodeBlock.Root class="max-w-md">
  <CodeBlock.Header>
    <CodeBlock.Title>src/lib/invoice-table.ts</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={code} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content {id} lineNumbers class={expanded ? undefined : 'max-h-48 overflow-y-hidden'}>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
  <CodeBlock.Footer class="justify-center">
    <Button
      variant="ghost"
      size="xs"
      aria-expanded={expanded}
      aria-controls={id}
      onclick={() => (expanded = !expanded)}
    >
      <ChevronDownIcon class="in-aria-expanded:rotate-180" />
      {expanded ? 'Show less' : 'Show more'}
    </Button>
  </CodeBlock.Footer>
</CodeBlock.Root>
```

```svelte
<script lang="ts">
  let expanded = $state(false);
  const id = $props.id();
</script>

<CodeBlock.Content {id} class={expanded ? undefined : 'max-h-64 overflow-y-hidden'} {code} />
<CodeBlock.Footer class="justify-center">
  <Button
    variant="ghost"
    size="xs"
    aria-expanded={expanded}
    aria-controls={id}
    onclick={() => (expanded = !expanded)}
  >
    {expanded ? 'Show less' : 'Show more'}
  </Button>
</CodeBlock.Footer>
```

### Max Height

To keep a long block from taking over the page, raise the cap instead of removing it. The expanded content scrolls.

```svelte run
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `import { createTable } from "./table"

export function createInvoiceTable(invoices: Invoice[]) {
  return createTable({
    data: invoices,
    columns: [
      { id: "number", header: "Invoice" },
      { id: "customer", header: "Customer" },
      { id: "status", header: "Status" },
      { id: "amount", header: "Amount", align: "end" },
    ],
    sort: { id: "number", direction: "desc" },
    search: ["number", "customer"],
    pageSize: 20,
    selectable: true,
    onSelect(rows) {
      console.log(rows.length, "invoices selected")
    },
    empty: "No invoices found.",
  })
}`;

  const id = $props.id();

  let expanded = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<CodeBlock.Root class="max-w-md">
  <CodeBlock.Header>
    <CodeBlock.Title>src/lib/invoice-table.ts</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={code} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content {id} lineNumbers class={expanded ? 'max-h-72' : 'max-h-48 overflow-y-hidden'}>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
  <CodeBlock.Footer class="justify-center">
    <Button
      variant="ghost"
      size="xs"
      aria-expanded={expanded}
      aria-controls={id}
      onclick={() => (expanded = !expanded)}
    >
      <ChevronDownIcon class="in-aria-expanded:rotate-180" />
      {expanded ? 'Show less' : 'Show more'}
    </Button>
  </CodeBlock.Footer>
</CodeBlock.Root>
```

## Size

Use `size="sm"` for tool and [Trace](#trace) output. It has tighter padding and `text-xs` text.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ pnpm add zod date-fns
Progress: resolved 412, reused 398, downloaded 14, added 14, done
Done in 2.8s using pnpm v10.18.0`;
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={output} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap code={output} />
  </CodeBlock.Root>
  <CodeBlock.Root size="sm">
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={output} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap code={output} />
  </CodeBlock.Root>
</div>
```

## Destructive

Use `variant="destructive"` for errors and failed output.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const error = `TypeError: Cannot read properties of undefined (reading 'map')
    at MessageList (src/lib/message-list.svelte:18:22)
    at update_reaction (svelte/src/internal/client/runtime.js:301:23)`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root variant="destructive">
    <CodeBlock.Header>
      <CodeBlock.Title>Error</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={error} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap code={error} />
  </CodeBlock.Root>
</div>
```

## Trace

Put a `CodeBlock.Root` with `size="sm"` in `Trace.CollapsibleContent` for tool and terminal output. Add `wrap` and a `max-h-64` class to `CodeBlock.Content` so long output wraps and scrolls inside the trace. The block sets its own text color, so `Trace.CollapsibleContent` does not mute it.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const output = `$ node --version
v24.18.0`;

  const error = `$ pnpm dev
Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1908:16)`;
</script>

<div class="w-full max-w-md">
  <Trace.Root>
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
          <CodeBlock.Content wrap class="max-h-64" code={output} />
        </CodeBlock.Root>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
    <Trace.Collapsible open>
      <Trace.CollapsibleTrigger>
        <Trace.Line status="error">
          <Trace.Icon>
            <TerminalIcon />
          </Trace.Icon>
          <Trace.Title>Failed to run pnpm dev</Trace.Title>
        </Trace.Line>
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>
        <CodeBlock.Root size="sm" variant="destructive">
          <CodeBlock.Content wrap class="max-h-64" code={error} />
        </CodeBlock.Root>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
  </Trace.Root>
</div>
```

## Tabs

Show several files with [Tabs](/docs/components/tabs), one `CodeBlock.Root` in each `Tabs.Content`.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const files = [
    {
      title: '+page.ts',
      language: 'ts',
      code: `export async function load({ fetch }) {
  const response = await fetch("/api/projects")

  return { projects: await response.json() }
}`,
    },
    {
      title: 'app.css',
      language: 'css',
      code: `@import "tailwindcss";

:root {
  --radius: 5px;
}`,
    },
    {
      title: '.env',
      language: 'bash',
      code: 'DATABASE_URL=postgres://localhost:5432/app',
    },
  ].map((file) => ({
    ...file,
    lines: useHighlightedCode(
      () => file.code,
      () => file.language,
    ),
  }));
</script>

<Tabs.Root value="+page.ts" class="w-full max-w-md">
  <Tabs.List>
    {#each files as file (file.title)}
      <Tabs.Trigger value={file.title}>{file.title}</Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each files as file (file.title)}
    <Tabs.Content value={file.title}>
      <CodeBlock.Root>
        <CodeBlock.Header>
          <CodeBlock.Title>{file.title}</CodeBlock.Title>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={file.code} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        <CodeBlock.Content lineNumbers>
          {#each file.lines.current as line, index (index)}
            <CodeBlock.Line code={line} />
          {/each}
        </CodeBlock.Content>
      </CodeBlock.Root>
    </Tabs.Content>
  {/each}
</Tabs.Root>
```

## Message

Put a `CodeBlock.Root` between paragraphs inside a [Message](/docs/components/message).

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `export async function load({ fetch }) {
  const response = await fetch("/api/projects")

  return { projects: await response.json() }
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="flex w-full max-w-md flex-col gap-4 text-sm">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>How do I load the projects?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content>
      <p>Fetch them in the load function of the page:</p>
      <CodeBlock.Root>
        <CodeBlock.Header>
          <CodeBlock.Title>src/routes/projects/+page.ts</CodeBlock.Title>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={code} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        <CodeBlock.Content>
          {#each lines.current as line, index (index)}
            <CodeBlock.Line code={line} />
          {/each}
        </CodeBlock.Content>
      </CodeBlock.Root>
      <p>The page gets the result as its data prop.</p>
    </Message.Content>
  </Message.Root>
</div>
```

## Syntax Highlighting

`useHighlightedCode` highlights with [Shiki](https://shiki.style). Its `current` property has one entry per line. Pass each one to the `code` prop of a `CodeBlock.Line`.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `{
  "location": "San Francisco",
  "temperature": 18,
  "unit": "celsius",
  "conditions": ["fog", "wind"]
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'json',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>getWeather output</CodeBlock.Title>
    </CodeBlock.Header>
    <CodeBlock.Content>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

```svelte
<script lang="ts">
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const lines = useHighlightedCode(
    () => code,
    () => 'json',
  );
</script>

<CodeBlock.Root>
  <CodeBlock.Content>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

Shiki uses its JavaScript regex engine, so there is no WASM to load.

### Languages

Each language loads the first time it is used. Edit the list in `lib/highlighter.ts`. A language that is not in the list renders as plain text.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const samples = [
    {
      language: 'css',
      title: 'src/app.css',
      code: `@import "tailwindcss";

:root {
  --radius: 5px;
}`,
    },
    {
      language: 'python',
      title: 'main.py',
      code: `def greet(name: str) -> str:
    return f"Hello, {name}!"`,
    },
    {
      language: 'text',
      title: 'notes.txt',
      code: 'A language that is not in the list renders as plain text.',
    },
  ];

  const lines = samples.map((sample) =>
    useHighlightedCode(
      () => sample.code,
      () => sample.language,
    ),
  );
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  {#each samples as sample, sampleIndex (sample.language)}
    <CodeBlock.Root>
      <CodeBlock.Header>
        <CodeBlock.Title>{sample.title}</CodeBlock.Title>
      </CodeBlock.Header>
      <CodeBlock.Content>
        {#each lines[sampleIndex].current as line, index (index)}
          <CodeBlock.Line code={line} />
        {/each}
      </CodeBlock.Content>
    </CodeBlock.Root>
  {/each}
</div>
```

The list ships with `bash`, `css`, `diff`, `html`, `javascript`, `json`, `jsx`, `markdown`, `python`, `sql`, `svelte`, `tsx`, `typescript` and `yaml`, plus aliases such as `ts`, `js`, `sh` and `yml`.

### Terminal Output

Pass `"ansi"` as the language to render the colors in terminal output. Without it, escape codes show as text.

```svelte run
<script lang="ts">
  import TerminalIcon from '@lucide/svelte/icons/terminal';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const output = `$ pnpm test
\x1b[32m✓\x1b[39m src/format.test.ts \x1b[2m(4 tests)\x1b[22m
\x1b[32m✓\x1b[39m src/parse.test.ts \x1b[2m(7 tests)\x1b[22m
\x1b[31m✗\x1b[39m src/stream.test.ts \x1b[2m(3 tests | 1 failed)\x1b[22m

\x1b[31mAssertionError: expected 'hello' to be 'hello world'\x1b[39m

Tests  \x1b[31m1 failed\x1b[39m | \x1b[32m13 passed\x1b[39m (14)`;

  // eslint-disable-next-line no-control-regex
  const plain = output.replace(/\x1b\[[\d;]*m/g, '');

  const lines = useHighlightedCode(
    () => output,
    () => 'ansi',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <TerminalIcon />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={plain} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

ANSI colors do not carry from one line to the next.

### Server Rendering

`highlightCode` is async and returns plain data, so you can call it in a `load` function. Shiki then stays out of the client bundle.

```ts title="src/routes/+page.server.ts"
import { highlightCode } from '#lib/highlighter.js';

const code = `export function add(a: number, b: number) {
  return a + b;
}`;

export async function load() {
  return {
    lines: (await highlightCode(code, 'ts')) ?? code.split('\n'),
  };
}
```

```svelte title="src/routes/+page.svelte"
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  let { data } = $props();
</script>

<CodeBlock.Root>
  <CodeBlock.Content lineNumbers>
    {#each data.lines as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

### Streaming

While the code streams, the hook tokenizes only the new lines, starting where the last line left off. Lines that did not change keep the same tokens, so Svelte skips them.

```svelte run
<script lang="ts">
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const code = `export function debounce<T extends unknown[]>(
  callback: (...args: T) => void,
  delay = 300
) {
  let timeout: ReturnType<typeof setTimeout>

  return (...args: T) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => callback(...args), delay)
  }
}`;

  let length = $state(code.length);
  const streamed = $derived(code.slice(0, length));
  const streaming = $derived(length < code.length);
  let interval: ReturnType<typeof setInterval> | undefined;

  const lines = useHighlightedCode(
    () => streamed,
    () => 'ts',
  );

  function replay() {
    length = 0;
    interval = setInterval(() => {
      length += 3;

      if (!streaming) {
        clearInterval(interval);
      }
    }, 30);
  }

  onDestroy(() => clearInterval(interval));
</script>

<div class="flex min-h-96 w-full max-w-md flex-col items-start gap-4">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>src/lib/debounce.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={streamed} disabled={streaming} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content lineNumbers>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
  <Button variant="outline" size="sm" disabled={streaming} onclick={replay}>
    <RotateCcwIcon />
    Replay
  </Button>
</div>
```

### Markdown

Render the message with [svelte-streamdown](https://github.com/beynar/svelte-streamdown) and route fenced code to a `CodeBlock` with `components.code`. Inline code goes through the `codespan` snippet, so it stays inline.

Install it first:

```bash
npm install svelte-streamdown
```

Then add its classes to your stylesheet:

```css title="src/routes/layout.css"
@source '../../node_modules/svelte-streamdown/**/*';
```

The `code` component gets `incomplete`, which is `true` until the closing fence arrives. Use it to disable the copy button while the code is incomplete.

```svelte title="markdown-code-block.svelte"
<script lang="ts">
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  let { token, incomplete }: { token: { text: string; lang?: string }; incomplete: boolean } =
    $props();

  const language = $derived(token.lang?.split(/\s/)[0] ?? '');
  const lines = useHighlightedCode(
    () => token.text,
    () => language,
  );
</script>

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>{language || 'text'}</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={token.text} disabled={incomplete} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content>
    {#each lines.current as line, index (index)}
      <CodeBlock.Line code={line} />
    {/each}
  </CodeBlock.Content>
</CodeBlock.Root>
```

```svelte
<script lang="ts">
  import { Streamdown } from 'svelte-streamdown';
  import MarkdownCodeBlock from './markdown-code-block.svelte';

  let { content }: { content: string } = $props();
</script>

<Streamdown {content} controls={false} components={{ code: MarkdownCodeBlock }}>
  {#snippet codespan({ children })}
    <code class="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]">{@render children()}</code>
  {/snippet}
</Streamdown>
```

## Accessibility

- `CodeBlock.Content` is a `pre` with a `code` element and always sets `dir="ltr"`, so code reads left to right on an RTL page.
- `CodeBlock.Content` has `tabindex={0}`, so keyboard users can focus it and scroll it. Pass `tabindex={-1}` to remove the tab stop.
- Floating actions show when focus is inside the block, not only on hover, so keyboard users can reach them.
- Line numbers are hidden from screen readers.
- Diff lines carry a `+` or `−` marker as well as a tint, so the change does not rely on color.
- `CodeBlock.CopyButton` is labelled "Copy", and a polite live region announces "Copied" after a successful copy.
- Give a wrap toggle `aria-pressed` so its state is announced.
- Give a Show More button `aria-expanded` and point `aria-controls` at the `id` of `CodeBlock.Content`.

## API Reference

### CodeBlock.Root

The surface that holds the header, the content and the footer.

<div class="typeset-scroll">

| Prop      | Type                         | Default     | Description                                                     |
| --------- | ---------------------------- | ----------- | --------------------------------------------------------------- |
| `variant` | `"default" \| "destructive"` | `"default"` | The tone of the block.                                          |
| `size`    | `"default" \| "sm"`          | `"default"` | `"sm"` has tighter padding and `text-xs` code, for tool output. |
| `class`   | `string`                     | -           | Additional classes to apply to the block.                       |

</div>

### CodeBlock.CopyButton

A ghost icon button that copies `value` to the clipboard. It accepts the props of [`Button`](/docs/components/button).

<div class="typeset-scroll">

| Prop    | Type     | Default | Description                                |
| ------- | -------- | ------- | ------------------------------------------ |
| `value` | `string` | -       | Required. The text to copy.                |
| `class` | `string` | -       | Additional classes to apply to the button. |

</div>

### CodeBlock.Content

The `pre` that scrolls or wraps.

<div class="typeset-scroll">

| Prop          | Type      | Default | Description                                                     |
| ------------- | --------- | ------- | --------------------------------------------------------------- |
| `code`        | `string`  | -       | Plain text to render. When it is set, `children` is ignored.    |
| `children`    | `Snippet` | -       | A list of `CodeBlock.Line`.                                     |
| `wrap`        | `boolean` | `false` | Wrap long lines instead of scrolling.                           |
| `lineNumbers` | `boolean` | `false` | Number each line. A `code` string is split into lines.          |
| `startLine`   | `number`  | `1`     | The number of the first line, when `lineNumbers` is set.        |
| `tabindex`    | `number`  | `0`     | Makes the content focusable so it can be scrolled by keyboard.  |
| `class`       | `string`  | -       | Additional classes to apply to the content, such as `max-h-72`. |

</div>

### CodeBlock.Line

One line of code.

<div class="typeset-scroll">

| Prop      | Type                                                 | Default     | Description                                                                              |
| --------- | ---------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------- |
| `variant` | `"default" \| "added" \| "removed" \| "highlighted"` | `"default"` | The state of the line.                                                                   |
| `code`    | `string \| CodeBlockLineToken[]`                     | -           | The line as plain text, or as highlighted tokens. When it is set, `children` is ignored. |
| `class`   | `string`                                             | -           | Additional classes to apply to the line.                                                 |

</div>

### useHighlightedCode

```ts
const lines = useHighlightedCode(
  () => code,
  () => language,
);
```

Returns an object whose `current` property has one entry per line, for the `code` prop of `CodeBlock.Line`. Each entry is the line's tokens once highlighting finishes. It is a plain string until then, and for a language that is not in the list.

<div class="typeset-scroll">

| Argument   | Type           | Description                                                 |
| ---------- | -------------- | ----------------------------------------------------------- |
| `code`     | `() => string` | The code to highlight. A trailing newline is ignored.       |
| `language` | `() => string` | A language or alias from `lib/highlighter.ts`, or `"ansi"`. |

</div>

---
title: Message Scroller
description: A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import MessageCircleDashedIcon from '@lucide/svelte/icons/message-circle-dashed';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const turns = [
    {
      prompt: 'The thread jumps around every time a reply streams in. How do I stop that?',
      reply:
        'Wrap the list in a Message Scroller. It keeps the new turn near the top and lets the reply grow into the space below it, so the text you are reading stays where it is.\n\nThe view only follows the reply when you ask for it with autoScroll, and it lets go as soon as the reader scrolls away.',
    },
    {
      prompt: 'And when someone sends a new message?',
      reply:
        'Set scrollAnchor on that row. It settles near the top of the viewport with a peek of the previous turn above it, so the context is not lost.\n\nThe reply then starts in view. Nothing jumps to the bottom and back.',
    },
    {
      prompt: 'What if they scrolled up to read an older answer?',
      reply:
        'Then they stay there. Scrolling away releases the view and new text arrives below without moving it.\n\nThe scroll button shows up while there is something further down. One press goes back to the latest message.',
    },
  ];

  type ChatMessage = { id: number; role: 'user' | 'reply'; text: string };

  let messages = $state<ChatMessage[]>([]);
  let streaming = $state(false);
  let interval: ReturnType<typeof setInterval> | undefined;

  const next = $derived(turns[messages.length / 2]);

  function send() {
    const { prompt, reply } = next;
    const id = messages.length;

    messages.push({ id, role: 'user', text: prompt }, { id: id + 1, role: 'reply', text: '…' });
    streaming = true;

    let length = 0;
    interval = setInterval(() => {
      length += 3;
      messages[id + 1].text = reply.slice(0, length);

      if (length >= reply.length) {
        clearInterval(interval);
        streaming = false;
      }
    }, 30);
  }

  onDestroy(() => clearInterval(interval));
</script>

<MessageScroller.Provider>
  <Card.Root class="h-140 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>New Chat</Card.Title>
      <Card.Description>Press send to add the next message.</Card.Description>
      <Card.Action>
        <Button
          variant="outline"
          size="icon"
          aria-label="Reset conversation"
          disabled={messages.length === 0 || streaming}
          onclick={() => (messages = [])}
        >
          <RotateCcwIcon />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      {#if messages.length === 0}
        <Empty.Root class="h-full">
          <Empty.Header>
            <Empty.Media variant="icon"><MessageCircleDashedIcon /></Empty.Media>
            <Empty.Title>No messages yet</Empty.Title>
            <Empty.Description>Send the first message to start.</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      {:else}
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={streaming} class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={String(message.id)}
                  scrollAnchor={message.role === 'user'}
                >
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                        <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      {/if}
    </Card.Content>
    <Card.Footer class="gap-4">
      <p class="line-clamp-2 min-w-0 flex-1 text-sm">
        {next ? next.prompt : 'No messages left. Reset the conversation.'}
      </p>
      <Button size="icon" aria-label="Send message" disabled={!next || streaming} onclick={send}>
        <ArrowUpIcon />
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Installation

<InstallCommand name="message-scroller" />

## Usage

```svelte
<script lang="ts">
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
</script>

<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport>
      <MessageScroller.Content>
        {#each messages as message (message.id)}
          <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
            <Message.Root />
          </MessageScroller.Item>
        {/each}
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

`MessageScroller` fills its parent, so place it inside a height-constrained
container.

```svelte
<div class="flex h-screen flex-col">
  <MessageScroller.Provider>
    <MessageScroller.Root class="flex-1">
      <!-- transcript -->
    </MessageScroller.Root>
  </MessageScroller.Provider>
</div>
```

## Composition

```svelte
<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport>
      <MessageScroller.Content>
        <MessageScroller.Item>
          <!-- a message, marker, or row -->
        </MessageScroller.Item>
        <MessageScroller.Item />
        <MessageScroller.Item />
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

- **`MessageScroller.Provider`** — the headless root. Owns scroll state and the behavior props for opening position, auto-scroll, anchoring, scroll commands, and visibility tracking.
- **`MessageScroller.Root`** — the styled frame. Lays out the viewport, content, and controls inside the provider.
- **`MessageScroller.Viewport`** — the scrollable element. Receives native scroll events and preserves the visible row when older messages are prepended.
- **`MessageScroller.Content`** — the transcript container. Holds the rows and provides the live-region defaults for new messages.
- **`MessageScroller.Item`** — the transcript row boundary. Wrap every direct child of the content so the scroller can measure, anchor, preserve position, track visibility, and jump to it. An item can be a message, marker, typing indicator, separator, join/leave event, or "load earlier" row.
- **`MessageScroller.Button`** — the scroll control. Scrolls to the start or end of the transcript and is inert until there is content in its direction.

## Core Concepts

### Anchoring Turns

A turn is the part of the conversation that starts a new exchange. That is usually the user's message and the reply that follows.

An anchor is the row the viewport should treat as the start of that turn. Mark
that row with `scrollAnchor`. When a new anchor is appended, the viewport moves
it near the top and keeps a peek of the previous item above it, so the new turn
does not feel detached from its context.

```svelte
<!-- This tells the scroller to anchor the user's message for the next turn. -->
<MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'} />
```

Scroll anchors are not tied to message role. You can turn any row into an anchor:
a user message, a system marker, a handoff event, or anything else that starts a
meaningful turn. `MessageScroller` only needs to know which row should anchor the
viewport.

In the following example, the user's message is anchored. When you send a new message, the viewport anchors it near the top and appends the reply below it. Switch the anchor to the reply to see the difference.

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import MessageCircleDashedIcon from '@lucide/svelte/icons/message-circle-dashed';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const script = [
    {
      id: 0,
      role: 'user',
      text: 'The thread jumps around every time a reply streams in. How do I stop that?',
    },
    {
      id: 1,
      role: 'reply',
      text: 'Wrap the list in a Message Scroller. It keeps the new turn near the top and lets the reply grow into the space below it, so the text you are reading stays where it is.\n\nThe view only follows the reply when you ask for it with autoScroll, and it lets go as soon as the reader scrolls away.',
    },
    { id: 2, role: 'user', text: 'And when someone sends a new message?' },
    {
      id: 3,
      role: 'reply',
      text: 'Set scrollAnchor on that row. It settles near the top of the viewport with a peek of the previous turn above it, so the context is not lost.\n\nThe reply then starts in view. Nothing jumps to the bottom and back.',
    },
    { id: 4, role: 'user', text: 'What if they scrolled up to read an older answer?' },
    {
      id: 5,
      role: 'reply',
      text: 'Then they stay there. Scrolling away releases the view and new text arrives below without moving it.\n\nThe scroll button shows up while there is something further down. One press goes back to the latest message.',
    },
  ];

  let anchor = $state('user');
  let count = $state(0);
  const messages = $derived(script.slice(0, count));
</script>

<Card.Root class="h-140 w-full max-w-sm gap-0">
  <Card.Header class="border-b">
    <Card.Title>Anchoring Turns</Card.Title>
    <Card.Description>Choose which row settles near the top.</Card.Description>
    <Card.Action>
      <Button
        variant="outline"
        size="icon"
        aria-label="Reset conversation"
        disabled={count === 0}
        onclick={() => (count = 0)}
      >
        <RotateCcwIcon />
      </Button>
    </Card.Action>
  </Card.Header>
  <Card.Content class="min-h-0 flex-1 p-0">
    {#if count === 0}
      <Empty.Root class="h-full">
        <Empty.Header>
          <Empty.Media variant="icon"><MessageCircleDashedIcon /></Empty.Media>
          <Empty.Title>No messages yet</Empty.Title>
          <Empty.Description>Send messages to see the selected row anchor.</Empty.Description>
        </Empty.Header>
      </Empty.Root>
    {:else}
      <MessageScroller.Provider>
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={String(message.id)}
                  scrollAnchor={message.role === anchor}
                >
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                        <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      </MessageScroller.Provider>
    {/if}
  </Card.Content>
  <Card.Footer class="justify-between gap-4">
    <ToggleGroup.Root
      type="single"
      aria-label="Anchored row"
      bind:value={
        () => anchor,
        (value) => {
          anchor = value || anchor;
          count = 0;
        }
      }
    >
      <ToggleGroup.Item value="user">User</ToggleGroup.Item>
      <ToggleGroup.Item value="reply">Reply</ToggleGroup.Item>
    </ToggleGroup.Root>
    <Button
      size="icon"
      aria-label="Send message"
      disabled={count === script.length}
      onclick={() => (count += 1)}
    >
      <ArrowUpIcon />
    </Button>
  </Card.Footer>
</Card.Root>
```

### Group Chat

In a group chat, a turn can start with something else, such as a marker like "Rocky joined the chat". Typing indicators and history controls usually should not anchor.

Because anchoring is role-independent, you can anchor a marker just as easily as
a message.

```svelte
<MessageScroller.Item messageId="rocky-joined" scrollAnchor>
  <Marker.Root variant="separator">
    <Marker.Content>Rocky joined the chat</Marker.Content>
  </Marker.Root>
</MessageScroller.Item>
```

```svelte run
<script lang="ts">
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const items = [
    {
      id: 'line',
      sender: 'Grace',
      text: '@mary, the astrophage line keeps matching the energy output of Venus. Can you check my math?',
    },
    {
      id: 'curve',
      sender: 'Mary',
      text: 'Confirmed. The curve points to a microorganism that harvests stellar energy and breeds near carbon dioxide. If @rocky agrees, this is the clue we need.',
    },
    { id: 'ping', sender: 'Grace', text: 'ping @rocky', scrollAnchor: true },
    { id: 'joined', text: 'Rocky joined the chat', scrollAnchor: true },
    {
      id: 'fuel',
      sender: 'Rocky',
      text: 'Amaze. Astrophage eats light, makes heat, goes to carbon dioxide. Rocky has fuel model. Grace is smart.',
    },
  ];

  let count = $state(3);
</script>

<MessageScroller.Provider>
  <Card.Root class="h-140 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>Group Chat</Card.Title>
      <Card.Description>The marker starts a new turn.</Card.Description>
      <Card.Action>
        <Button
          variant="outline"
          size="icon"
          aria-label="Reset conversation"
          disabled={count === 3}
          onclick={() => (count = 3)}
        >
          <RotateCcwIcon />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each items.slice(0, count) as { id, sender, text, scrollAnchor } (id)}
              <MessageScroller.Item messageId={id} {scrollAnchor}>
                {#if sender}
                  <Message.Root align={sender === 'Grace' ? 'end' : 'start'}>
                    <Message.Content>
                      {#if sender !== 'Grace'}
                        <Message.Header>{sender}</Message.Header>
                      {/if}
                      <Bubble.Root variant={sender === 'Grace' ? 'default' : 'secondary'}>
                        <Bubble.Content>{text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                {:else}
                  <Marker.Root variant="separator">
                    <Marker.Content>{text}</Marker.Content>
                  </Marker.Root>
                {/if}
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer>
      <Button class="w-full" disabled={count === items.length} onclick={() => (count += 1)}>
        {count === 3 ? 'Add Rocky' : 'Send message as Rocky'}
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

### Keeping Context Visible

When a new turn starts, it should still feel like part of the same continuous
thread. `scrollPreviousItemPeek` keeps a slice of the previous item visible
above the anchor, so the reader keeps their context instead of feeling like the
conversation restarted on a blank page.

```svelte
<!-- Keep 64px of the previous turn visible above the newly anchored row. -->
<MessageScroller.Provider scrollPreviousItemPeek={64}>
  <MessageScroller.Root>
    <!-- anchored turns -->
  </MessageScroller.Root>
</MessageScroller.Provider>
```

Adjust the peek amount in the example below to see how it affects the conversation.

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  const turns = [
    {
      prompt: 'The thread jumps around every time a reply streams in. How do I stop that?',
      reply:
        'Wrap the list in a Message Scroller. It keeps the new turn near the top and lets the reply grow into the space below it, so the text you are reading stays where it is.\n\nThe view only follows the reply when you ask for it with autoScroll, and it lets go as soon as the reader scrolls away.',
    },
    {
      prompt: 'And when someone sends a new message?',
      reply:
        'Set scrollAnchor on that row. It settles near the top of the viewport with a peek of the previous turn above it, so the context is not lost.\n\nThe reply then starts in view. Nothing jumps to the bottom and back.',
    },
    {
      prompt: 'What if they scrolled up to read an older answer?',
      reply:
        'Then they stay there. Scrolling away releases the view and new text arrives below without moving it.\n\nThe scroll button shows up while there is something further down. One press goes back to the latest message.',
    },
  ];

  type ChatMessage = { id: number; role: 'user' | 'reply'; text: string };

  let messages = $state<ChatMessage[]>([
    { id: 0, role: 'user', text: turns[0].prompt },
    { id: 1, role: 'reply', text: turns[0].reply },
  ]);
  let streaming = $state(false);
  let interval: ReturnType<typeof setInterval> | undefined;

  const next = $derived(turns[messages.length / 2]);

  function send() {
    const { prompt, reply } = next;
    const id = messages.length;

    messages.push({ id, role: 'user', text: prompt }, { id: id + 1, role: 'reply', text: '…' });
    streaming = true;

    let length = 0;
    interval = setInterval(() => {
      length += 3;
      messages[id + 1].text = reply.slice(0, length);

      if (length >= reply.length) {
        clearInterval(interval);
        streaming = false;
      }
    }, 30);
  }

  onDestroy(() => clearInterval(interval));

  let peek = $state(64);
</script>

<MessageScroller.Provider scrollPreviousItemPeek={peek}>
  <Card.Root class="h-140 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>Keeping Context Visible</Card.Title>
      <Card.Description>New turns keep part of the last one in view.</Card.Description>
      <Card.Action>
        <Button
          variant="outline"
          size="icon"
          aria-label="Reset conversation"
          disabled={messages.length === 2 || streaming}
          onclick={() => (messages = messages.slice(0, 2))}
        >
          <RotateCcwIcon />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content aria-busy={streaming} class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item
                messageId={String(message.id)}
                scrollAnchor={message.role === 'user'}
              >
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                      <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer class="gap-4">
      <Slider
        type="single"
        aria-label="Peek of the previous turn"
        bind:value={peek}
        min={0}
        max={128}
        step={8}
      />
      <span class="w-12 shrink-0 text-sm tabular-nums">{peek}px</span>
      <Button size="icon" aria-label="Send message" disabled={!next || streaming} onclick={send}>
        <ArrowUpIcon />
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

### Following the Live Edge

When the reader is at the live edge, either because they stayed there or
returned there, `autoScroll` keeps streamed replies in view as they grow.
Scrolling away from the live edge releases the view, whether by wheel, touch,
keyboard scroll keys, or dragging the scrollbar. An explicit message jump
releases it too. New chunks can then arrive without moving the reader.

`autoScroll` composes with turn anchoring. When a new turn anchors near the
top, the view stays put while the reply streams into the room below it. Once
the reply fills the viewport, the reader is back at the live edge and
follow-output takes over from the anchor.

```svelte
<MessageScroller.Provider autoScroll>
  <MessageScroller.Root>
    <!-- streamed turns -->
  </MessageScroller.Root>
</MessageScroller.Provider>
```

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import MessageCircleDashedIcon from '@lucide/svelte/icons/message-circle-dashed';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import { onDestroy } from 'svelte';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const turns = [
    {
      prompt: 'The thread jumps around every time a reply streams in. How do I stop that?',
      reply:
        'Wrap the list in a Message Scroller. It keeps the new turn near the top and lets the reply grow into the space below it, so the text you are reading stays where it is.\n\nThe view only follows the reply when you ask for it with autoScroll, and it lets go as soon as the reader scrolls away.',
    },
    {
      prompt: 'And when someone sends a new message?',
      reply:
        'Set scrollAnchor on that row. It settles near the top of the viewport with a peek of the previous turn above it, so the context is not lost.\n\nThe reply then starts in view. Nothing jumps to the bottom and back.',
    },
    {
      prompt: 'What if they scrolled up to read an older answer?',
      reply:
        'Then they stay there. Scrolling away releases the view and new text arrives below without moving it.\n\nThe scroll button shows up while there is something further down. One press goes back to the latest message.',
    },
  ];

  type ChatMessage = { id: number; role: 'user' | 'reply'; text: string };

  let messages = $state<ChatMessage[]>([]);
  let streaming = $state(false);
  let interval: ReturnType<typeof setInterval> | undefined;

  const next = $derived(turns[messages.length / 2]);

  function send() {
    const { prompt, reply } = next;
    const id = messages.length;

    messages.push({ id, role: 'user', text: prompt }, { id: id + 1, role: 'reply', text: '…' });
    streaming = true;

    let length = 0;
    interval = setInterval(() => {
      length += 3;
      messages[id + 1].text = reply.slice(0, length);

      if (length >= reply.length) {
        clearInterval(interval);
        streaming = false;
      }
    }, 30);
  }

  onDestroy(() => clearInterval(interval));
</script>

<MessageScroller.Provider autoScroll>
  <Card.Root class="h-140 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>Streaming</Card.Title>
      <Card.Description>The view follows the latest text.</Card.Description>
      <Card.Action>
        <Button
          variant="outline"
          size="icon"
          aria-label="Reset conversation"
          disabled={messages.length === 0 || streaming}
          onclick={() => (messages = [])}
        >
          <RotateCcwIcon />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      {#if messages.length === 0}
        <Empty.Root class="h-full">
          <Empty.Header>
            <Empty.Media variant="icon"><MessageCircleDashedIcon /></Empty.Media>
            <Empty.Title>Ready to stream</Empty.Title>
            <Empty.Description>Send a message to stream a reply.</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      {:else}
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={streaming} class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={String(message.id)}
                  scrollAnchor={message.role === 'user'}
                >
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                        <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      {/if}
    </Card.Content>
    <Card.Footer class="gap-4">
      <p class="line-clamp-2 min-w-0 flex-1 text-sm">
        {next ? next.prompt : 'No messages left. Reset the conversation.'}
      </p>
      <Button size="icon" aria-label="Send message" disabled={!next || streaming} onclick={send}>
        <ArrowUpIcon />
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

Calling `scrollToEnd`, or pressing `MessageScroller.Button`, re-engages
follow-output when `autoScroll` is enabled, so a reader who scrolled away can
return to the live edge and keep following. The root and viewport expose
`data-autoscrolling` while that programmatic scroll to the latest message runs,
so you can conditionally apply styles during the transition.

### Opening Saved Threads

It can seem reasonable to reopen a saved thread at the absolute end of the
transcript, but that often drops the reader into the conversation without enough
context. A better default is `"last-anchor"`: show the last meaningful turn,
like the user's latest message, with the reply below it.

That gives the reader an immediate place in the thread. They can see what they
asked, where the answer starts, and continue from there without reconstructing
the conversation from the bottom edge.

```svelte
<MessageScroller.Provider defaultScrollPosition="last-anchor">
  <MessageScroller.Root>
    <!-- transcript -->
  </MessageScroller.Root>
</MessageScroller.Provider>
```

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const messages = [
    { id: 'turn-1', role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 'reply-1',
      role: 'reply',
      text: 'The first alert was a delayed export job. It started backing up around 09:42 and triggered the warning once the retry queue crossed the threshold.\n\nExports for larger workspaces were running about 12 minutes behind.',
    },
    { id: 'turn-2', role: 'user', text: 'Was checkout affected?' },
    {
      id: 'reply-2',
      role: 'reply',
      text: 'No checkout errors were reported. Payments, orders and confirmation emails stayed inside their normal range.\n\nThe only elevated metric was the depth of the export queue.',
    },
    { id: 'turn-3', role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 'reply-3',
      role: 'reply',
      text: 'Only the export queue worker. The deploy moved large CSV jobs onto the shared retry policy, so each failed attempt held a worker slot longer than before.',
    },
    { id: 'turn-4', role: 'user', text: 'Do we need to roll back?' },
    {
      id: 'reply-4',
      role: 'reply',
      text: 'Not yet. The queue is recovering now that there are fewer retries, and the oldest job is under five minutes old.\n\nKeep the rollback ready in case the queue starts to climb again.',
    },
  ];

  let position = $state<'start' | 'end' | 'last-anchor'>('last-anchor');
</script>

<Card.Root class="h-120 w-full max-w-sm gap-0">
  <Card.Header class="border-b">
    <Card.Title>Opening Position</Card.Title>
    <Card.Description>Choose where a saved thread opens.</Card.Description>
  </Card.Header>
  <Card.Content class="min-h-0 flex-1 p-0">
    {#key position}
      <MessageScroller.Provider defaultScrollPosition={position}>
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                        <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      </MessageScroller.Provider>
    {/key}
  </Card.Content>
  <Card.Footer>
    <Tabs.Root bind:value={position} class="w-full">
      <Tabs.List class="w-full">
        <Tabs.Trigger value="start">start</Tabs.Trigger>
        <Tabs.Trigger value="end">end</Tabs.Trigger>
        <Tabs.Trigger value="last-anchor">last-anchor</Tabs.Trigger>
      </Tabs.List>
    </Tabs.Root>
  </Card.Footer>
</Card.Root>
```

`"last-anchor"` is keyed on `scrollAnchor`, not message role. If no anchor
exists, or the last anchored turn already fits in the viewport, it falls back to
`"end"`.

Use `"start"` when you want to resume at the beginning of a conversation, or
`"end"` when the absolute latest message is the right place to land.

### Avoiding a Flash on Reload

A scroll container always opens at the top. HTML has no way to set `scrollTop`,
so a server-rendered transcript shows the oldest messages first. After
JavaScript runs, `defaultScrollPosition` moves the view, and you see a jump.

When `defaultScrollPosition` is `"end"` or `"last-anchor"`, the viewport has
`data-pending-scroll` until that position is applied. The styled viewport stays
hidden while the attribute is present, so you see the frame instead of the jump.
`"start"` does not need this.

If you want `"end"` visible on first paint, add an inline script right after the
viewport. Give the viewport an `id`, scroll it to the bottom, and remove
`data-pending-scroll`.

```svelte
<script>
  const scrollToEndScript = `(function () {
    var viewport = document.getElementById("messages")
    if (!viewport) {
      return
    }
    viewport.scrollTop = viewport.scrollHeight
    viewport.removeAttribute("data-pending-scroll")
  })()`;
</script>

<MessageScroller.Root>
  <MessageScroller.Viewport id="messages">
    <MessageScroller.Content>
      <!-- transcript -->
    </MessageScroller.Content>
  </MessageScroller.Viewport>
  {@html `<script>${scrollToEndScript}</script>`}
  <MessageScroller.Button />
</MessageScroller.Root>
```

Put the script in your page, not in the scroller. It only works for `"end"`, and
only when the messages are already in the HTML. If you use a Content Security Policy, pass a `nonce`.

Do not use this script with `"last-anchor"`. Skip it when messages load on the
client.

### Loading Earlier Messages

Loading earlier messages should not move the conversation the reader is already
looking at. When older rows are prepended above the current transcript,
`MessageScroller.Viewport` preserves the visible row so the reader stays in the
same place while history loads above them.

This is enabled by default through `preserveScrollOnPrepend`.

```svelte run
<script lang="ts">
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const history = [
    { id: 'turn-1', role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 'reply-1',
      role: 'reply',
      text: 'The first alert was a delayed export job. It started backing up around 09:42 and triggered the warning once the retry queue crossed the threshold.\n\nExports for larger workspaces were running about 12 minutes behind.',
    },
    { id: 'turn-2', role: 'user', text: 'Was checkout affected?' },
    {
      id: 'reply-2',
      role: 'reply',
      text: 'No checkout errors were reported. Payments, orders and confirmation emails stayed inside their normal range.\n\nThe only elevated metric was the depth of the export queue.',
    },
    { id: 'turn-3', role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 'reply-3',
      role: 'reply',
      text: 'Only the export queue worker. The deploy moved large CSV jobs onto the shared retry policy, so each failed attempt held a worker slot longer than before.',
    },
    { id: 'turn-4', role: 'user', text: 'Do we need to roll back?' },
    {
      id: 'reply-4',
      role: 'reply',
      text: 'Not yet. The queue is recovering now that there are fewer retries, and the oldest job is under five minutes old.\n\nKeep the rollback ready in case the queue starts to climb again.',
    },
  ];

  let loaded = $state(false);
  const messages = $derived(loaded ? history : history.slice(-4));
</script>

<MessageScroller.Provider>
  <Card.Root class="h-120 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>Load History</Card.Title>
      <Card.Description>Earlier messages load above your place.</Card.Description>
      <Card.Action>
        <Button
          variant="outline"
          size="icon"
          aria-label="Reset conversation"
          disabled={!loaded}
          onclick={() => (loaded = false)}
        >
          <RotateCcwIcon />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                      <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer>
      <Button class="w-full" disabled={loaded} onclick={() => (loaded = true)}>
        {loaded ? 'History loaded, scroll up' : 'Load history'}
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

Use stable `messageId` values for message rows. That gives the scroller a
specific row to preserve instead of guessing from whichever pixel happens to sit
at the viewport edge.

### Animating New Messages

`MessageScroller.Item` can be animated directly. Keep `messageId` and `scrollAnchor`
on it, and use transform and opacity for the entrance.

A common chat pattern is to animate the user's message when it is sent, then let
the reply stream into a regular row below it. Start the user row below
its final position so it feels like it rises from the live edge of the viewport.

```svelte
<MessageScroller.Item
  class="animate-in duration-300 fade-in slide-in-from-bottom-2"
  messageId={message.id}
  scrollAnchor
/>
```

```svelte run
<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import MessageCircleDashedIcon from '@lucide/svelte/icons/message-circle-dashed';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Select from '#lib/components/ui/select/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  const script = [
    { id: 'turn-1', role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 'reply-1',
      role: 'reply',
      text: 'The first alert was a delayed export job. It started backing up around 09:42 and triggered the warning once the retry queue crossed the threshold.\n\nExports for larger workspaces were running about 12 minutes behind.',
    },
    { id: 'turn-2', role: 'user', text: 'Was checkout affected?' },
    {
      id: 'reply-2',
      role: 'reply',
      text: 'No checkout errors were reported. Payments, orders and confirmation emails stayed inside their normal range.\n\nThe only elevated metric was the depth of the export queue.',
    },
    { id: 'turn-3', role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 'reply-3',
      role: 'reply',
      text: 'Only the export queue worker. The deploy moved large CSV jobs onto the shared retry policy, so each failed attempt held a worker slot longer than before.',
    },
    { id: 'turn-4', role: 'user', text: 'Do we need to roll back?' },
    {
      id: 'reply-4',
      role: 'reply',
      text: 'Not yet. The queue is recovering now that there are fewer retries, and the oldest job is under five minutes old.\n\nKeep the rollback ready in case the queue starts to climb again.',
    },
  ];

  const animations = [
    { name: 'Fade', class: 'fade-in' },
    { name: 'Slide up', class: 'slide-in-from-bottom-4' },
    { name: 'Slide in', class: 'slide-in-from-right-8' },
  ];

  let count = $state(0);
  const messages = $derived(script.slice(0, count));

  let selected = $state('Slide up');
  const animation = $derived(animations.find(({ name }) => name === selected)?.class);
</script>

<Card.Root class="h-120 w-full max-w-sm gap-0">
  <Card.Header class="border-b">
    <Card.Title>Animation</Card.Title>
    <Card.Description>Choose how your messages enter.</Card.Description>
    <Card.Action>
      <Button
        variant="outline"
        size="icon"
        aria-label="Reset conversation"
        disabled={count === 0}
        onclick={() => (count = 0)}
      >
        <RotateCcwIcon />
      </Button>
    </Card.Action>
  </Card.Header>
  <Card.Content class="min-h-0 flex-1 p-0">
    {#if count === 0}
      <Empty.Root class="h-full">
        <Empty.Header>
          <Empty.Media variant="icon"><MessageCircleDashedIcon /></Empty.Media>
          <Empty.Title>No messages yet</Empty.Title>
          <Empty.Description>Send the first message to see it enter.</Empty.Description>
        </Empty.Header>
      </Empty.Root>
    {:else}
      <MessageScroller.Provider>
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={message.id}
                  scrollAnchor={message.role === 'user'}
                  class={
                    message.role === 'user' ? ['animate-in duration-200', animation] : undefined
                  }
                >
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                        <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      </MessageScroller.Provider>
    {/if}
  </Card.Content>
  <Card.Footer class="justify-between gap-4">
    <Select.Root type="single" bind:value={selected}>
      <Select.Trigger aria-label="Animation" class="w-32">{selected}</Select.Trigger>
      <Select.Content>
        {#each animations as { name } (name)}
          <Select.Item value={name} label={name} />
        {/each}
      </Select.Content>
    </Select.Root>
    <Button
      size="icon"
      aria-label="Send message"
      disabled={count === script.length}
      onclick={() => (count += 2)}
    >
      <ArrowUpIcon />
    </Button>
  </Card.Footer>
</Card.Root>
```

Avoid animating height, margin, or padding for row entrances; those changes can
fight the scroller's positioning work. If the reader prefers reduced motion,
skip the entrance animation and keep the scroll behavior the same.

### Jumping to Messages

Search results, permalinks, outline items, and toolbar buttons often need to
drive the transcript from outside the message list. Use `useMessageScroller` for
those controls. Because the hooks read from `MessageScroller.Provider`, they work
in any component inside the provider, including controls rendered outside the
`MessageScroller.Root` frame.

```svelte
<script lang="ts">
  import { useMessageScroller } from '#lib/components/ui/message-scroller/index.js';

  const { scrollToMessage, scrollToEnd, scrollToStart } = useMessageScroller();
</script>
```

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { useMessageScroller } from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 'turn-1', role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 'reply-1',
      role: 'reply',
      text: 'The first alert was a delayed export job. It started backing up around 09:42 and triggered the warning once the retry queue crossed the threshold.\n\nExports for larger workspaces were running about 12 minutes behind.',
    },
    { id: 'turn-2', role: 'user', text: 'Was checkout affected?' },
    {
      id: 'reply-2',
      role: 'reply',
      text: 'No checkout errors were reported. Payments, orders and confirmation emails stayed inside their normal range.\n\nThe only elevated metric was the depth of the export queue.',
    },
    { id: 'turn-3', role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 'reply-3',
      role: 'reply',
      text: 'Only the export queue worker. The deploy moved large CSV jobs onto the shared retry policy, so each failed attempt held a worker slot longer than before.',
    },
    { id: 'turn-4', role: 'user', text: 'Do we need to roll back?' },
    {
      id: 'reply-4',
      role: 'reply',
      text: 'Not yet. The queue is recovering now that there are fewer retries, and the oldest job is under five minutes old.\n\nKeep the rollback ready in case the queue starts to climb again.',
    },
  ];
</script>

{#snippet jumpMenu()}
  {const scroller = useMessageScroller()}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button variant="outline" {...props}>Jump to</Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end" class="w-72">
      {#each messages.filter(({ role }) => role === 'user') as message (message.id)}
        <DropdownMenu.Item
          onSelect={() => scroller.scrollToMessage(message.id, { behavior: 'smooth' })}
        >
          <span class="truncate">{message.text}</span>
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<MessageScroller.Provider defaultScrollPosition="end">
  <Card.Root class="h-120 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b">
      <Card.Title>Commands</Card.Title>
      <Card.Description>Drive the thread from outside.</Card.Description>
      <Card.Action>
        {@render jumpMenu()}
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                      <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
  </Card.Root>
</MessageScroller.Provider>
```

`scrollToMessage` targets the `messageId` on `MessageScroller.Item`, so rows that
need to be addressable should have stable ids. `scrollToMessage` returns `false`
when the target is not mounted and cannot be queued.

`scrollToMessage` can queue a target before items exist, which covers
client-resolved permalinks while the transcript mounts. After rows have mounted,
a missing id returns `false` instead of starting a guessed retry loop. A `true`
result means the scroll ran or was queued, not that the row is already in view.

### Tracking the Reader's Position

Use `useMessageScrollerVisibility` to track the reader's position in the
conversation. A common example is a table-of-contents or a jump menu that
highlights the current anchored turn.

```svelte
<script lang="ts">
  import { useMessageScrollerVisibility } from '#lib/components/ui/message-scroller/index.js';

  const visibility = useMessageScrollerVisibility();
</script>
```

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import {
    useMessageScroller,
    useMessageScrollerVisibility,
  } from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 'turn-1', role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 'reply-1',
      role: 'reply',
      text: 'The first alert was a delayed export job. It started backing up around 09:42 and triggered the warning once the retry queue crossed the threshold.\n\nExports for larger workspaces were running about 12 minutes behind.',
    },
    { id: 'turn-2', role: 'user', text: 'Was checkout affected?' },
    {
      id: 'reply-2',
      role: 'reply',
      text: 'No checkout errors were reported. Payments, orders and confirmation emails stayed inside their normal range.\n\nThe only elevated metric was the depth of the export queue.',
    },
    { id: 'turn-3', role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 'reply-3',
      role: 'reply',
      text: 'Only the export queue worker. The deploy moved large CSV jobs onto the shared retry policy, so each failed attempt held a worker slot longer than before.',
    },
    { id: 'turn-4', role: 'user', text: 'Do we need to roll back?' },
    {
      id: 'reply-4',
      role: 'reply',
      text: 'Not yet. The queue is recovering now that there are fewer retries, and the oldest job is under five minutes old.\n\nKeep the rollback ready in case the queue starts to climb again.',
    },
  ];
</script>

{#snippet outline()}
  {const scroller = useMessageScroller()}
  {const visibility = useMessageScrollerVisibility()}
  <nav aria-label="Outline" class="flex w-full flex-col gap-1">
    {#each messages.filter(({ role }) => role === 'user') as message (message.id)}
      <button
        type="button"
        aria-current={visibility.currentAnchorId === message.id ? 'location' : undefined}
        class="truncate rounded-sm border border-transparent px-2 py-1 text-left text-sm hover:bg-muted aria-[current=location]:border-border aria-[current=location]:bg-primary aria-[current=location]:text-primary-foreground"
        onclick={() => scroller.scrollToMessage(message.id, { behavior: 'smooth' })}
      >
        {message.text}
      </button>
    {/each}
  </nav>
{/snippet}

<MessageScroller.Provider defaultScrollPosition="start">
  <Card.Root class="h-140 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>Outline</Card.Title>
      <Card.Description>The current turn is highlighted.</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                      <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer>{@render outline()}</Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

`currentAnchorId` answers "where am I" by reporting the current anchored turn,
and it stays set after that anchor scrolls above the viewport. `visibleMessageIds`
answers "what is on screen", in document order.

Visibility is pay-for-what-you-use. Tracking only runs while something
subscribes to `useMessageScrollerVisibility`, and rows need a `messageId` to
participate.

### Reading Scroll State

Use `useMessageScrollerScrollable` when you need scroll state in JavaScript, such
as a status indicator or a custom "jump to latest" control. It reports which
edges the viewport can still scroll toward; "at the start/end" is the negation
(`!start` / `!end`), and "scrollable at all" is `start || end`. For styling the
scroller itself, prefer the `data-scrollable` attribute.

```svelte
<script lang="ts">
  import { useMessageScrollerScrollable } from '#lib/components/ui/message-scroller/index.js';

  const scrollable = useMessageScrollerScrollable();
</script>
```

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { useMessageScrollerScrollable } from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 'turn-1', role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 'reply-1',
      role: 'reply',
      text: 'The first alert was a delayed export job. It started backing up around 09:42 and triggered the warning once the retry queue crossed the threshold.\n\nExports for larger workspaces were running about 12 minutes behind.',
    },
    { id: 'turn-2', role: 'user', text: 'Was checkout affected?' },
    {
      id: 'reply-2',
      role: 'reply',
      text: 'No checkout errors were reported. Payments, orders and confirmation emails stayed inside their normal range.\n\nThe only elevated metric was the depth of the export queue.',
    },
    { id: 'turn-3', role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 'reply-3',
      role: 'reply',
      text: 'Only the export queue worker. The deploy moved large CSV jobs onto the shared retry policy, so each failed attempt held a worker slot longer than before.',
    },
    { id: 'turn-4', role: 'user', text: 'Do we need to roll back?' },
    {
      id: 'reply-4',
      role: 'reply',
      text: 'Not yet. The queue is recovering now that there are fewer retries, and the oldest job is under five minutes old.\n\nKeep the rollback ready in case the queue starts to climb again.',
    },
  ];
</script>

{#snippet status()}
  {const scrollable = useMessageScrollerScrollable()}
  <p class="w-full text-center text-sm">
    {#if scrollable.start && scrollable.end}
      You can scroll both ways.
    {:else if scrollable.end}
      You are at the top.
    {:else if scrollable.start}
      You are at the latest message.
    {:else}
      All messages fit.
    {/if}
  </p>
{/snippet}

<MessageScroller.Provider defaultScrollPosition="start">
  <Card.Root class="h-120 w-full max-w-sm gap-0">
    <Card.Header class="border-b">
      <Card.Title>Scroll State</Card.Title>
      <Card.Description>Scroll the thread to see the footer change.</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'default' : 'secondary'}>
                      <Bubble.Content class="whitespace-pre-line">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer>{@render status()}</Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Performance

`MessageScroller` is benchmarked against large transcripts with markdown and
composed message rows.

The scroll hot path stays outside of Svelte state: no transcript-row rerenders for
scroll, no forced layout on every scroll, and as little off-screen paint
work as the browser can avoid.

Scroll position, anchoring, and follow-output are tracked imperatively and mirrored onto the root and viewport through `data-*` attributes, so scrolling and streaming do not rerender transcript rows.

The styled `MessageScroller.Item` also ships with `content-visibility: auto` and
`contain-intrinsic-size`. Rows stay in the DOM for selection, copy,
find-in-page, SSR, and assistive tech, but the browser can skip rendering work
for rows far outside the viewport.

Visibility tracking is pay-for-what-you-use. A jump menu or active
turn indicator costs nothing until something subscribes to
`useMessageScrollerVisibility`.

This is comfortable for the expected range of a chat transcript: hundreds to low
thousands of turns, including messages with markdown and composed components.

## Virtualization

Virtualization is intentionally left outside the primitive. `MessageScroller`
renders real DOM rows and stays fast well into the thousands of turns (see
[Performance](#performance)), so most transcripts never need it.

When a transcript is large enough to need virtualization, use
`MessageScroller.Viewport` as the scroll element and let the virtualizer own the
rows.

```svelte
<script lang="ts">
  import { useVirtualizer } from '@shadcn-svelte/primitives/svelte-virtual';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  let {
    messages,
  }: {
    messages: Array<{ id: string; content: import('svelte').Snippet }>;
  } = $props();

  let viewport = $state<HTMLDivElement | null>(null);

  const virtualizer = useVirtualizer({
    get count() {
      return messages.length;
    },
    getScrollElement: () => viewport,
    estimateSize: () => 86,
    getItemKey: (index) => messages[index]?.id ?? index,
    overscan: 8,
  });
</script>

<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport bind:ref={viewport}>
      <MessageScroller.Content class="block min-h-full">
        <div class="relative w-full" style="height: {virtualizer.getTotalSize()}px">
          {#each virtualizer.getVirtualItems() as virtualItem (virtualItem.key)}
            {const message = $derived(messages[virtualItem.index])}
            {#if message}
              <div
                data-index={virtualItem.index}
                class="absolute start-0 top-0 w-full"
                style="transform: translateY({virtualItem.start}px)"
                {@attach (node) => virtualizer.measureElement(node)}
              >
                <Message.Root>{@render message.content()}</Message.Root>
              </div>
            {/if}
          {/each}
        </div>
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

## Accessibility

`MessageScroller` keeps the scroll container keyboard reachable and the
transcript announceable without forcing a specific message UI.

`MessageScroller.Viewport` is a labelled, keyboard-focusable scroll region by
default. It uses `role="region"`, `aria-label="Messages"`, and `tabindex={0}`,
so keyboard users can focus the transcript and scroll it directly.

`MessageScroller.Content` marks the transcript as a live region with
`role="log"` and `aria-relevant="additions"`. New rows can be announced, but
streamed text mutations do not have to be announced token by token.

```svelte
<MessageScroller.Content aria-busy={status === 'streaming'}>
  <!-- messages -->
</MessageScroller.Content>
```

Pass `aria-busy` while a turn streams if announcements should wait for the
completed message row.

`MessageScroller.Button` renders a real button. When there is nothing to scroll
toward, it sets `inert`, uses `tabindex={-1}`, and exposes `data-active="false"`
so inactive scroll controls do not create extra focus stops.

## Unstyled

The behavior in `MessageScroller` comes from the `@shadcn-svelte/primitives` package. Import the
headless parts from `@shadcn-svelte/primitives/message-scroller` when you want your own markup
and styles.

## API Reference

The props, data attributes, and hooks for every part live on the unstyled
`MessageScroller` primitives in `@shadcn-svelte/primitives/message-scroller`. They are identical
for the styled component and the unstyled parts.

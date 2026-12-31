<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import ImageIcon from '@lucide/svelte/icons/image';
  import MessageCircleDashedIcon from '@lucide/svelte/icons/message-circle-dashed';
  import PaperclipIcon from '@lucide/svelte/icons/paperclip';
  import PlusIcon from '@lucide/svelte/icons/plus';
  import RotateCwIcon from '@lucide/svelte/icons/rotate-cw';
  import { onDestroy } from 'svelte';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  const turns = [
    {
      prompt:
        "I'm building a chat for our app and the scroll behavior is driving me nuts. Every time a reply streams in, the whole thread jumps around.",
      reply:
        'Wrap the list in a Message Scroller. The new turn settles near the top and the reply grows into the space below it, so the text you are reading stays where it is.',
    },
    {
      prompt: "And if they've scrolled up to read an older answer?",
      reply:
        'Then they stay there. New text arrives below without moving the view, and a button appears that leads back to the latest message.',
    },
  ];

  let messages = $state<{ id: number; mine: boolean; text: string }[]>([]);
  let streaming = $state(false);
  let interval: ReturnType<typeof setInterval> | undefined;

  const next = $derived(turns[messages.length / 2]);

  function send() {
    const { prompt, reply } = next;
    const id = messages.length;
    let length = 0;

    messages.push({ id, mine: true, text: prompt }, { id: id + 1, mine: false, text: '…' });
    streaming = true;
    interval = setInterval(() => {
      length += 3;
      messages[id + 1].text = reply.slice(0, length);
      if (length < reply.length) return;
      clearInterval(interval);
      streaming = false;
    }, 30);
  }

  onDestroy(() => clearInterval(interval));
</script>

<MessageScroller.Provider>
  <Card.Root class="h-140 gap-0">
    <Card.Header class="border-b">
      <Card.Title>New Chat</Card.Title>
      <Card.Description>How can I help you today?</Card.Description>
      <Card.Action>
        <Button
          variant="outline"
          size="icon"
          aria-label="Reset conversation"
          disabled={streaming}
          onclick={() => (messages = [])}
        >
          <RotateCwIcon />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      {#if messages.length === 0}
        <Empty.Root class="h-full">
          <Empty.Header>
            <Empty.Media variant="icon"><MessageCircleDashedIcon /></Empty.Media>
            <Empty.Title>Good morning!</Empty.Title>
            <Empty.Description>
              What are we working on today? Press send to start a new conversation.
            </Empty.Description>
          </Empty.Header>
        </Empty.Root>
      {:else}
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={streaming} class="p-(--card-spacing)">
              {#each messages as { id, mine, text } (id)}
                <MessageScroller.Item messageId={String(id)} scrollAnchor={mine}>
                  <Message.Root align={mine ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={mine ? 'default' : 'secondary'}>
                        <Bubble.Content>{text}</Bubble.Content>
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
    <Card.Footer>
      <InputGroup.Root class="h-auto">
        <p class="line-clamp-2 h-13 w-full px-3 pt-2.5">
          {next ? next.prompt : 'No messages left. Reset the conversation.'}
        </p>
        <InputGroup.Addon align="block-end">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <InputGroup.Button
                  {...props}
                  variant="outline"
                  size="icon-sm"
                  aria-label="Add files"
                >
                  <PlusIcon />
                </InputGroup.Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="start" side="top" class="w-48">
              <DropdownMenu.Item><PaperclipIcon /> Add Photos & Files</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item><ImageIcon /> Create Image</DropdownMenu.Item>
              <DropdownMenu.Item><GlobeIcon /> Web Search</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
          <InputGroup.Button
            variant="default"
            size="icon-sm"
            class="ml-auto"
            aria-label="Send"
            disabled={!next || streaming}
            onclick={send}
          >
            <ArrowUpIcon />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>

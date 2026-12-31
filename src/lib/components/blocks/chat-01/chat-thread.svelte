<script lang="ts">
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import PaperclipIcon from '@lucide/svelte/icons/paperclip';
  import SendIcon from '@lucide/svelte/icons/send-horizontal';
  import XIcon from '@lucide/svelte/icons/x';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import type { Conversation } from './conversations.js';

  let { conversation }: { conversation: Conversation } = $props();

  let text = $state('');
  let files = $state<{ name: string; size: string }[]>([]);
  let fileInput: HTMLInputElement;

  const empty = $derived(!text.trim() && files.length === 0);

  function attach() {
    for (const { name, size } of fileInput.files ?? []) {
      files.push({ name, size: `${Math.ceil(size / 1024)} KB` });
    }
    fileInput.value = '';
  }

  function send(event: Event) {
    event.preventDefault();
    if (empty) return;
    conversation.messages.push({
      id: conversation.messages.length + 1,
      mine: true,
      text: text.trim(),
      time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      files,
    });
    text = '';
    files = [];
  }
</script>

<header class="flex h-14 shrink-0 items-center gap-2 border-b bg-card px-4">
  <Sidebar.Trigger class="-ms-1" />
  <Separator orientation="vertical" class="me-2 data-vertical:h-5 data-vertical:self-auto" />
  <div class="leading-tight">
    <h1 class="font-bold">{conversation.name}</h1>
    <p class="text-xs text-muted-foreground">{conversation.online ? 'Online' : 'Offline'}</p>
  </div>
</header>

<MessageScroller.Provider autoScroll>
  <MessageScroller.Root class="flex-1">
    <MessageScroller.Viewport>
      <MessageScroller.Content class="mx-auto w-full max-w-3xl justify-end p-4 md:p-6">
        {#each conversation.messages as { id, mine, text, time, files } (id)}
          <MessageScroller.Item messageId={String(id)}>
            <Message.Root align={mine ? 'end' : 'start'}>
              {#if !mine}
                <Message.Avatar>
                  <Avatar.Root>
                    <Avatar.Fallback>{conversation.initials}</Avatar.Fallback>
                  </Avatar.Root>
                </Message.Avatar>
              {/if}
              <Message.Content>
                {#if text}
                  <Bubble.Root variant={mine ? 'default' : 'secondary'}>
                    <Bubble.Content class="whitespace-pre-line">{text}</Bubble.Content>
                  </Bubble.Root>
                {/if}
                {#each files as { name, size }, index (index)}
                  <Attachment.Root>
                    <Attachment.Media><FileTextIcon /></Attachment.Media>
                    <Attachment.Content>
                      <Attachment.Title>{name}</Attachment.Title>
                      <Attachment.Description>{size}</Attachment.Description>
                    </Attachment.Content>
                  </Attachment.Root>
                {/each}
                <Message.Footer>{time}</Message.Footer>
              </Message.Content>
            </Message.Root>
          </MessageScroller.Item>
        {/each}
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>

<form class="shrink-0 border-t bg-card p-4" onsubmit={send}>
  <InputGroup.Root class="mx-auto max-w-3xl">
    {#if files.length}
      <InputGroup.Addon align="block-start" class="flex-wrap">
        {#each files as { name, size }, index (index)}
          <Attachment.Root size="sm">
            <Attachment.Media><FileTextIcon /></Attachment.Media>
            <Attachment.Content>
              <Attachment.Title>{name}</Attachment.Title>
              <Attachment.Description>{size}</Attachment.Description>
            </Attachment.Content>
            <Attachment.Actions>
              <Attachment.Action aria-label="Remove {name}" onclick={() => files.splice(index, 1)}>
                <XIcon />
              </Attachment.Action>
            </Attachment.Actions>
          </Attachment.Root>
        {/each}
      </InputGroup.Addon>
    {/if}
    <InputGroup.Textarea
      bind:value={text}
      placeholder="Write a message..."
      aria-label="Message"
      class="max-h-40 min-h-12"
      onkeydown={(event) => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) send(event);
      }}
    />
    <InputGroup.Addon align="block-end" class="justify-between">
      <input bind:this={fileInput} type="file" multiple hidden onchange={attach} />
      <InputGroup.Button size="icon-sm" aria-label="Attach files" onclick={() => fileInput.click()}>
        <PaperclipIcon />
      </InputGroup.Button>
      <InputGroup.Button type="submit" variant="default" size="sm" disabled={empty}>
        Send <SendIcon data-icon="inline-end" />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</form>

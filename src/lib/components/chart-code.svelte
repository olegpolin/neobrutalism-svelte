<script lang="ts">
  import InstallCommand from '#lib/components/install-command.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  let { name, code }: { name: string; code: string } = $props();
</script>

{#snippet source()}
  {const lines = useHighlightedCode(
    () => code,
    () => 'svelte',
  )}
  <CodeBlock.Root>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={code} />
    </CodeBlock.Actions>
    <CodeBlock.Content class="max-h-96">
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
{/snippet}

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline" size="xs">Get code</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content class="sm:max-w-3xl">
    <Dialog.Title class="font-mono">{name}</Dialog.Title>
    <div class="min-w-0 [&>*]:mt-0">
      <InstallCommand {name} />
    </div>
    {@render source()}
  </Dialog.Content>
</Dialog.Root>

<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  let { text }: { text: string } = $props();
</script>

<CodeBlock.CopyButton value={text} variant="outline" class="absolute top-2.5 right-3 shadow-none" />

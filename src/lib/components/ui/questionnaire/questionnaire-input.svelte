<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.InputProps = $props();
</script>

<div
  data-slot="questionnaire-input-wrapper"
  class="group/questionnaire-input relative w-full min-w-0"
>
  <QuestionnairePrimitive.Input
    bind:ref
    data-slot="questionnaire-input"
    class={cn(
      'h-9 min-h-11 w-full min-w-0 rounded-lg border border-input bg-card px-3 py-1 text-base placeholder:text-muted-foreground disabled:pointer-events-none disabled:bg-muted disabled:opacity-50 aria-invalid:border-destructive sm:min-h-0 md:text-sm',
      className,
    )}
    {...restProps}
  />
</div>

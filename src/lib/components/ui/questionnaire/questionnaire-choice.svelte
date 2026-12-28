<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import CheckIcon from '@lucide/svelte/icons/check';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...restProps
  }: QuestionnairePrimitive.ChoiceProps = $props();
</script>

<QuestionnairePrimitive.Choice
  bind:ref
  data-slot="questionnaire-choice"
  class={cn(
    'group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-2.5 rounded-lg border border-input bg-card px-3 py-2.5 text-start text-sm select-none not-data-checked:hover:bg-muted has-[>input:focus-visible]:outline-3 has-[>input:focus-visible]:outline-offset-2 has-[>input:focus-visible]:outline-ring data-invalid:border-destructive data-checked:bg-secondary data-disabled:pointer-events-none data-disabled:opacity-50',
    className,
  )}
  {...restProps}
>
  <QuestionnairePrimitive.ChoiceInput
    data-slot="questionnaire-choice-input"
    class="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
  />
  <span
    aria-hidden="true"
    data-slot="questionnaire-choice-indicator"
    class="pointer-events-none flex size-5 shrink-0 items-center justify-center rounded-sm border border-foreground bg-card group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:border-border group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:text-primary-foreground"
  >
    <span
      data-slot="questionnaire-choice-indicator-dot"
      class="hidden size-2 rounded-full bg-primary-foreground group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
    ></span>
    <CheckIcon
      data-slot="questionnaire-choice-indicator-check"
      class="hidden size-4 stroke-3 group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
    />
  </span>
  <QuestionnairePrimitive.ChoiceLabel
    data-slot="questionnaire-choice-label"
    class="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug"
  >
    {@render children?.()}
  </QuestionnairePrimitive.ChoiceLabel>
  <QuestionnairePrimitive.ChoiceShortcut
    data-slot="questionnaire-choice-shortcut"
    class="pointer-events-none ms-auto hidden size-5 shrink-0 items-center justify-center rounded-sm border border-input bg-card font-mono text-xs leading-none text-card-foreground group-data-[shortcut]/questionnaire-choice:inline-flex"
  />
</QuestionnairePrimitive.Choice>

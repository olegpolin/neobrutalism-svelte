<script lang="ts">
  import type { TocHeading } from '@mdsvex/plugin-toc';

  let { headings }: { headings: TocHeading[] } = $props();

  let scrollY = $state(0);

  // The last heading above or in the top fifth of the window, or the last one at the end of the page.
  const active = $derived(
    scrollY > 0
      ? headings.findLast(
          ({ id }) =>
            document.getElementById(id)!.getBoundingClientRect().top < innerHeight / 5 ||
            scrollY + innerHeight >= document.documentElement.scrollHeight - 1,
        )
      : undefined,
  );
</script>

<svelte:window bind:scrollY />

<nav aria-label="On this page" class="flex flex-col gap-2 px-6 pb-8">
  <p class="h-6 text-sm font-bold">On This Page</p>
  {#each headings as heading (heading.id)}
    <a
      href="#{heading.id}"
      class={[
        'text-[0.8rem] transition-colors hover:text-foreground',
        heading === active ? 'text-foreground' : 'text-muted-foreground',
        heading.depth > 2 && 'pl-4',
      ]}
    >
      {heading.text}
    </a>
  {/each}
</nav>

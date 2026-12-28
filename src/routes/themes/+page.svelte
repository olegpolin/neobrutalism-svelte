<script lang="ts">
  import { onMount } from 'svelte';
  import CheckIcon from '@lucide/svelte/icons/check';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import { setTheme, theme } from 'mode-watcher';
  import Cards from '#lib/components/cards/cards.svelte';
  import InstallCommand from '#lib/components/install-command.svelte';
  import Seo from '#lib/components/seo.svelte';
  import ThemeSwatches from '#lib/components/theme-swatches.svelte';
  import { themeCode } from '#lib/theme-code.js';
  import { radii, themes } from '#lib/themes.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const description = 'Pick a color, a color mode and corners, then copy the CSS to your project.';
  const defaultRadius = '5px';

  // Empty until the saved choice is known, so the default doesn't flash.
  let radius = $state('');
  let copied = $state(false);
  let timeout: ReturnType<typeof setTimeout>;

  const name = $derived(theme.current || themes[0]);

  onMount(() => {
    radius = localStorage.radius ?? defaultRadius;
  });

  function setRadius(value: string) {
    if (!value) return;
    radius = localStorage.radius = value;
    document.documentElement.style.setProperty('--radius', value);
  }

  function reset() {
    setTheme(themes[0]);
    setRadius(defaultRadius);
  }

  async function copy() {
    await navigator.clipboard.writeText(themeCode(name, radius));
    copied = true;
    clearTimeout(timeout);
    timeout = setTimeout(() => (copied = false), 2000);
  }
</script>

<Seo title="Themes" {description} />

<div
  class="mx-auto grid w-full max-w-384 items-start gap-8 px-4 py-10 md:px-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:py-12"
>
  <div class="flex min-w-0 flex-col gap-6 lg:sticky lg:top-28">
    <header class="flex flex-col gap-2">
      <h1 class="text-4xl font-bold tracking-tight">Themes</h1>
      <p class="text-lg text-muted-foreground">{description}</p>
    </header>
    <Card.Root>
      <Card.Content>
        <Field.Group>
          <Field.Field>
            <Field.Title>Color</Field.Title>
            <ThemeSwatches />
          </Field.Field>
          <Field.Field>
            <Field.Title>Corners</Field.Title>
            <ToggleGroup.Root
              type="single"
              variant="outline"
              class="w-full"
              aria-label="Corners"
              bind:value={() => radius, setRadius}
            >
              {#each radii as value (value)}
                <ToggleGroup.Item {value} class="flex-1">{value}</ToggleGroup.Item>
              {/each}
            </ToggleGroup.Root>
          </Field.Field>
        </Field.Group>
      </Card.Content>
      <Card.Footer class="gap-4">
        <Button onclick={copy}>
          {#if copied}
            <CheckIcon data-icon="inline-start" /> Copied
          {:else}
            <CopyIcon data-icon="inline-start" /> Copy CSS
          {/if}
        </Button>
        <Button variant="outline" onclick={reset}>Reset</Button>
      </Card.Footer>
    </Card.Root>
    <div>
      <p class="text-sm">Or add the colors with the CLI:</p>
      <InstallCommand name="theme-{name}" />
    </div>
  </div>
  <div class="min-w-0 max-md:-mx-4"><Cards /></div>
</div>

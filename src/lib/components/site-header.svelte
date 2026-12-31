<script lang="ts">
  import { page } from '$app/state';
  import CommandMenu from '#lib/components/command-menu.svelte';
  import MobileNav from '#lib/components/mobile-nav.svelte';
  import ModeSwitcher from '#lib/components/mode-switcher.svelte';
  import ThemePicker from '#lib/components/theme-picker.svelte';
  import { siteConfig } from '#lib/config.js';
  import { mainNav } from '#lib/navigation.js';
  import { Button } from '#lib/components/ui/button/index.js';

  // The deepest link that contains the page, so docs pages highlight a link too.
  const current = $derived(
    mainNav.findLast(({ href }) => `${page.url.pathname}/`.startsWith(`${href}/`))?.href,
  );
</script>

<header class="sticky top-0 z-50 flex h-16 items-center gap-2 border-b-4 bg-card px-4 lg:px-6">
  <MobileNav />
  <a href="/" class="mr-2 hidden shrink-0 items-center gap-2 font-bold whitespace-nowrap lg:flex">
    <svg viewBox="0 0 32 32" stroke="var(--border)" stroke-linecap="round" class="size-8">
      <rect x="5" y="5" width="26" height="26" rx="4" stroke="none" class="fill-border" />
      <rect x="2" y="2" width="25" height="25" rx="4" stroke-width="2.5" class="fill-primary" />
      <path d="m21 14-7.5 7.5M20 8 8 20" stroke-width="3" />
    </svg>
    {siteConfig.name}
  </a>
  <nav aria-label="Main" class="hidden lg:flex">
    {#each mainNav as { title, href } (href)}
      <Button
        variant="ghost"
        size="sm"
        {href}
        aria-current={href === current ? 'page' : undefined}
        class="focus-visible:z-10 aria-[current]:border-border aria-[current]:bg-primary aria-[current]:text-primary-foreground"
      >
        {title}
      </Button>
    {/each}
  </nav>
  <div class="ml-auto flex items-center gap-2">
    <CommandMenu />
    <Button
      variant="ghost"
      size="icon"
      href={siteConfig.github}
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub repository"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
        />
      </svg>
    </Button>
    <ThemePicker />
    <ModeSwitcher />
  </div>
</header>

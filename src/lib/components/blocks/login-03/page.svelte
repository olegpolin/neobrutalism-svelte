<script lang="ts">
  import GalleryVerticalEndIcon from '@lucide/svelte/icons/gallery-vertical-end';
  import LoginForm from '#lib/components/blocks/login-03/login-form.svelte';
</script>

<main class="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
  <div class="flex w-full max-w-sm flex-col gap-6">
    <a href="#top" class="flex items-center gap-2 self-center rounded-sm text-lg font-bold">
      <div
        class="flex size-8 items-center justify-center rounded-md border bg-primary text-primary-foreground"
      >
        <GalleryVerticalEndIcon class="size-4" />
      </div>
      Acme Inc.
    </a>
    <LoginForm />
  </div>
</main>

<script lang="ts">
  import FolderIcon from '@lucide/svelte/icons/folder';
  import AppSidebar from '#lib/components/blocks/sidebar-07/app-sidebar.svelte';
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const stats = [
    { label: 'Requests', value: '24,310' },
    { label: 'Cached', value: '92%' },
    { label: 'Errors', value: '3' },
  ];
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset>
    <header class="flex h-14 shrink-0 items-center gap-2 border-b bg-card px-4">
      <Sidebar.Trigger class="-ms-1" />
      <Separator orientation="vertical" class="me-2 data-vertical:h-5 data-vertical:self-auto" />
      <Breadcrumb.Root>
        <Breadcrumb.List>
          <Breadcrumb.Item class="hidden md:inline-flex">
            <Breadcrumb.Link href="#top">Build Your Application</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Separator class="hidden md:block" />
          <Breadcrumb.Item>
            <Breadcrumb.Page>Data Fetching</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
    </header>
    <div class="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div class="grid gap-6 md:grid-cols-3">
        {#each stats as { label, value } (label)}
          <Card.Root>
            <Card.Header>
              <Card.Description>{label}</Card.Description>
              <Card.Title class="text-3xl">{value}</Card.Title>
            </Card.Header>
          </Card.Root>
        {/each}
      </div>
      <Empty.Root class="border border-solid bg-card shadow-md">
        <Empty.Header>
          <Empty.Media variant="icon"><FolderIcon /></Empty.Media>
          <Empty.Title>No projects yet</Empty.Title>
          <Empty.Description>Create your first project to see it here.</Empty.Description>
        </Empty.Header>
        <Empty.Content><Button>New project</Button></Empty.Content>
      </Empty.Root>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>

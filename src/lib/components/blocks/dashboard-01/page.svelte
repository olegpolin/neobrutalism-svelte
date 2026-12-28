<script lang="ts">
  import PlusIcon from '@lucide/svelte/icons/plus';
  import AppSidebar from '#lib/components/blocks/dashboard-01/app-sidebar.svelte';
  import ProjectsTable from '#lib/components/blocks/dashboard-01/projects-table.svelte';
  import StatCards from '#lib/components/blocks/dashboard-01/stat-cards.svelte';
  import VisitorsChart from '#lib/components/blocks/dashboard-01/visitors-chart.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset class="@container/main min-w-0">
    <header class="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b px-4 py-2 md:px-6">
      <Sidebar.Trigger class="-ms-1" />
      <Separator orientation="vertical" class="me-2 data-vertical:h-5 data-vertical:self-auto" />
      <h1 class="text-lg font-bold">Dashboard</h1>
      <Button href="#top" size="sm" class="ms-auto">
        <PlusIcon data-icon="inline-start" /> New project
      </Button>
    </header>
    <div class="flex flex-col gap-6 p-4 md:p-6">
      <StatCards />
      <VisitorsChart />
      <ProjectsTable />
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>

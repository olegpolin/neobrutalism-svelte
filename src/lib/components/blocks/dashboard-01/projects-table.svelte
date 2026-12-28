<script lang="ts">
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import EyeIcon from '@lucide/svelte/icons/eye';
  import LoaderIcon from '@lucide/svelte/icons/loader';
  import TrashIcon from '@lucide/svelte/icons/trash-2';
  import { SvelteSet } from 'svelte/reactivity';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const statuses = {
    active: { label: 'Active', icon: LoaderIcon, variant: 'outline' },
    review: { label: 'In review', icon: EyeIcon, variant: 'secondary' },
    done: { label: 'Done', icon: CircleCheckIcon, variant: 'default' },
  } as const;

  type Project = {
    id: number;
    name: string;
    status: keyof typeof statuses;
    owner: string;
    due: string;
    budget: number;
  };

  let projects = $state.raw<Project[]>([
    {
      id: 1,
      name: 'Website redesign',
      status: 'active',
      owner: 'Mia',
      due: 'Jul 4',
      budget: 18000,
    },
    { id: 2, name: 'Mobile app', status: 'active', owner: 'Noah', due: 'Aug 21', budget: 42500 },
    {
      id: 3,
      name: 'Brand guidelines',
      status: 'review',
      owner: 'Ada',
      due: 'Jun 30',
      budget: 6400,
    },
    {
      id: 4,
      name: 'Billing migration',
      status: 'done',
      owner: 'Leo',
      due: 'Jun 12',
      budget: 12900,
    },
    { id: 5, name: 'Summer campaign', status: 'review', owner: 'Mia', due: 'Jul 11', budget: 9800 },
    { id: 6, name: 'Customer survey', status: 'done', owner: 'Ada', due: 'May 28', budget: 2100 },
    { id: 7, name: 'Data warehouse', status: 'active', owner: 'Leo', due: 'Sep 2', budget: 31000 },
    { id: 8, name: 'Help center', status: 'done', owner: 'Noah', due: 'Jun 5', budget: 5600 },
  ]);

  let tab = $state('all');
  const selected = new SvelteSet<number>();

  const rows = $derived(projects.filter(({ status }) => tab === 'all' || status === tab));
  const selectedRows = $derived(rows.filter(({ id }) => selected.has(id)));

  function toggle(items: Project[], checked: boolean) {
    for (const { id } of items) {
      if (checked) selected.add(id);
      else selected.delete(id);
    }
  }

  function duplicate(project: Project) {
    const id = Math.max(...projects.map(({ id }) => id)) + 1;
    projects = [...projects, { ...project, id, name: `${project.name} copy` }];
  }

  function remove(items: Project[]) {
    toggle(items, false);
    projects = projects.filter((project) => !items.includes(project));
  }
</script>

<Tabs.Root bind:value={tab} class="gap-4">
  <div class="flex flex-wrap items-center justify-between gap-4">
    <Tabs.List aria-label="Project status">
      <Tabs.Trigger value="all">All</Tabs.Trigger>
      {#each Object.entries(statuses) as [value, { label }] (value)}
        <Tabs.Trigger {value}>{label}</Tabs.Trigger>
      {/each}
    </Tabs.List>
    <Button
      variant="outline"
      disabled={selectedRows.length === 0}
      onclick={() => remove(selectedRows)}
    >
      <TrashIcon data-icon="inline-start" /> Delete {selectedRows.length} selected
    </Button>
  </div>
  <Tabs.Content value={tab} class="rounded-lg shadow-md">
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head class="w-10">
            <Checkbox
              aria-label="Select all projects"
              bind:checked={
                () => rows.length > 0 && selectedRows.length === rows.length,
                (checked) => toggle(rows, checked)
              }
              indeterminate={selectedRows.length > 0 && selectedRows.length < rows.length}
            />
          </Table.Head>
          <Table.Head>Project</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head>Owner</Table.Head>
          <Table.Head>Due</Table.Head>
          <Table.Head class="text-end">Budget</Table.Head>
          <Table.Head class="w-10"><span class="sr-only">Actions</span></Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each rows as project (project.id)}
          {const { id, name, owner, due, budget } = $derived(project)}
          {const status = $derived(statuses[project.status])}
          <Table.Row data-state={selected.has(id) ? 'selected' : undefined}>
            <Table.Cell>
              <Checkbox
                aria-label="Select {name}"
                bind:checked={() => selected.has(id), (checked) => toggle([project], checked)}
              />
            </Table.Cell>
            <Table.Cell class="font-bold">{name}</Table.Cell>
            <Table.Cell>
              <Badge variant={status.variant}><status.icon /> {status.label}</Badge>
            </Table.Cell>
            <Table.Cell>{owner}</Table.Cell>
            <Table.Cell>{due}</Table.Cell>
            <Table.Cell class="text-end tabular-nums">${budget.toLocaleString('en-US')}</Table.Cell>
            <Table.Cell class="py-1">
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  {#snippet child({ props })}
                    <Button {...props} variant="ghost" size="icon-sm" aria-label="{name} actions">
                      <EllipsisIcon />
                    </Button>
                  {/snippet}
                </DropdownMenu.Trigger>
                <DropdownMenu.Content align="end">
                  <DropdownMenu.Item onSelect={() => duplicate(project)}>
                    <CopyIcon /> Duplicate
                  </DropdownMenu.Item>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item variant="destructive" onSelect={() => remove([project])}>
                    <TrashIcon /> Delete
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            </Table.Cell>
          </Table.Row>
        {:else}
          <Table.Row>
            <Table.Cell colspan={7} class="h-24 text-center">No projects here.</Table.Cell>
          </Table.Row>
        {/each}
      </Table.Body>
    </Table.Root>
  </Tabs.Content>
</Tabs.Root>

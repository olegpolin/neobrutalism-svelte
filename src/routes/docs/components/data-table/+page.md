---
title: Data Table
description: Powerful tables with sorting, filtering, pagination and row selection.
doc: https://tanstack.com/table/latest/docs/framework/svelte/quick-start
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import ArrowUpDownIcon from '@lucide/svelte/icons/arrow-up-down';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import { SvelteSet } from 'svelte/reactivity';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const payments = [
    { id: 'm5gr84i9', status: 'success', email: 'ken99@example.com', amount: 316 },
    { id: '3u1reuv4', status: 'success', email: 'abe45@example.com', amount: 242 },
    { id: 'derv1ws0', status: 'processing', email: 'monserrat44@example.com', amount: 837 },
    { id: '5kma53ae', status: 'success', email: 'silas22@example.com', amount: 874 },
    { id: 'bhqecj4p', status: 'failed', email: 'carmella@example.com', amount: 721 },
    { id: '728ed52f', status: 'pending', email: 'maria@example.com', amount: 100 },
    { id: '489e1d42', status: 'processing', email: 'jordan@example.com', amount: 125 },
  ];

  const pageSize = 5;
  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  let filter = $state('');
  let sort = $state<'ascending' | 'descending' | undefined>();
  let page = $state(0);
  const visible = $state({ status: true, email: true, amount: true });
  const selected = new SvelteSet<string>();

  const filtered = $derived(payments.filter((p) => p.email.includes(filter.toLowerCase())));
  const sorted = $derived(
    sort
      ? filtered.toSorted(
          (a, b) => a.email.localeCompare(b.email) * (sort === 'ascending' ? 1 : -1),
        )
      : filtered,
  );
  const rows = $derived(sorted.slice(page * pageSize, (page + 1) * pageSize));
  const selectedRows = $derived(rows.filter((row) => selected.has(row.id)).length);

  function toggle(ids: string[], checked: boolean) {
    for (const id of ids) {
      if (checked) selected.add(id);
      else selected.delete(id);
    }
  }
</script>

<div class="flex w-full flex-col gap-4">
  <div class="flex items-center justify-between gap-4">
    <Input
      placeholder="Filter emails..."
      aria-label="Filter emails"
      bind:value={filter}
      oninput={() => (page = 0)}
      class="max-w-xs"
    />
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="outline">
            Columns <ChevronDownIcon data-icon="inline-end" />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.CheckboxItem bind:checked={visible.status}>Status</DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem bind:checked={visible.email}>Email</DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem bind:checked={visible.amount}>Amount</DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </div>

  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head class="w-10">
          <Checkbox
            aria-label="Select all"
            bind:checked={
              () => rows.length > 0 && selectedRows === rows.length,
              (checked) =>
                toggle(
                  rows.map((row) => row.id),
                  checked,
                )
            }
            indeterminate={selectedRows > 0 && selectedRows < rows.length}
          />
        </Table.Head>
        {#if visible.status}
          <Table.Head>Status</Table.Head>
        {/if}
        {#if visible.email}
          <Table.Head aria-sort={sort ?? 'none'}>
            <Button
              variant="ghost"
              size="sm"
              class="-ml-3 font-bold hover:text-foreground"
              onclick={() => (sort = sort === 'ascending' ? 'descending' : 'ascending')}
            >
              Email
              {#if sort === 'ascending'}
                <ArrowUpIcon data-icon="inline-end" />
              {:else if sort === 'descending'}
                <ArrowDownIcon data-icon="inline-end" />
              {:else}
                <ArrowUpDownIcon data-icon="inline-end" />
              {/if}
            </Button>
          </Table.Head>
        {/if}
        {#if visible.amount}
          <Table.Head class="text-end">Amount</Table.Head>
        {/if}
        <Table.Head class="w-10"><span class="sr-only">Actions</span></Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each rows as row (row.id)}
        <Table.Row data-state={selected.has(row.id) ? 'selected' : undefined}>
          <Table.Cell>
            <Checkbox
              aria-label="Select row"
              bind:checked={() => selected.has(row.id), (checked) => toggle([row.id], checked)}
            />
          </Table.Cell>
          {#if visible.status}
            <Table.Cell class="capitalize">{row.status}</Table.Cell>
          {/if}
          {#if visible.email}
            <Table.Cell>{row.email}</Table.Cell>
          {/if}
          {#if visible.amount}
            <Table.Cell class="text-end font-bold tabular-nums">
              {currency.format(row.amount)}
            </Table.Cell>
          {/if}
          <Table.Cell class="py-1">
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                {#snippet child({ props })}
                  <Button {...props} variant="ghost" size="icon-sm" aria-label="Open menu">
                    <EllipsisIcon />
                  </Button>
                {/snippet}
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end" class="w-auto">
                <DropdownMenu.Item onclick={() => navigator.clipboard.writeText(row.id)}>
                  Copy payment ID
                </DropdownMenu.Item>
                <DropdownMenu.Separator />
                <DropdownMenu.Item>View customer</DropdownMenu.Item>
                <DropdownMenu.Item>View payment details</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Table.Cell>
        </Table.Row>
      {:else}
        <Table.Row>
          <Table.Cell colspan={5} class="h-24 text-center">No results.</Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>

  <div class="flex items-center gap-4">
    <p class="flex-1 text-sm text-muted-foreground">
      {selected.size} of {payments.length} row(s) selected.
    </p>
    <Button variant="outline" size="sm" disabled={page === 0} onclick={() => page--}>
      Previous
    </Button>
    <Button
      variant="outline"
      size="sm"
      disabled={(page + 1) * pageSize >= filtered.length}
      onclick={() => page++}
    >
      Next
    </Button>
  </div>
</div>
```

## Introduction

Data tables are difficult to componentize because of the wide variety of features they support, and the uniqueness of every data set. So instead of trying to create a one-size-fits-all solution, this guide helps you build your own.

There are two ways to do it:

- **With runes.** The table above uses only the `<Table />` component, `$state` and `$derived`. This is enough when all the rows are in the browser and there are a few features to support.
- **With [TanStack Table](https://tanstack.com/table).** A better fit when you want typed column definitions, many features, or a server that sorts and paginates.

## Installation

<InstallCommand name="table" />

The table above also uses the [Button](/docs/components/button), [Checkbox](/docs/components/checkbox), [Dropdown Menu](/docs/components/dropdown-menu) and [Input](/docs/components/input) components.

## With Runes

Every feature is one step in a chain of `$derived` values. The table renders the last one, `rows`.

### Filtering

Keep the text in state and derive the matching rows from it. Go back to the first page whenever it changes.

```svelte
<script lang="ts">
  let filter = $state('');

  const filtered = $derived(payments.filter((p) => p.email.includes(filter.toLowerCase())));
</script>

<Input placeholder="Filter emails..." bind:value={filter} oninput={() => (page = 0)} />
```

### Sorting

Sort the filtered rows with `toSorted`, which leaves the original array as it is. Set `aria-sort` on the column header so that the direction is announced.

```svelte
<script lang="ts">
  let sort = $state<'ascending' | 'descending' | undefined>();

  const sorted = $derived(
    sort
      ? filtered.toSorted(
          (a, b) => a.email.localeCompare(b.email) * (sort === 'ascending' ? 1 : -1),
        )
      : filtered,
  );
</script>

<Table.Head aria-sort={sort ?? 'none'}>
  <Button
    variant="ghost"
    size="sm"
    class="-ml-3 font-bold hover:text-foreground"
    onclick={() => (sort = sort === 'ascending' ? 'descending' : 'ascending')}
  >
    Email
    <ArrowUpDownIcon data-icon="inline-end" />
  </Button>
</Table.Head>
```

### Pagination

Slice the sorted rows. For a list of page numbers, use the [Pagination](/docs/components/pagination) component.

```svelte
<script lang="ts">
  const pageSize = 5;

  let page = $state(0);

  const rows = $derived(sorted.slice(page * pageSize, (page + 1) * pageSize));
</script>

<Button variant="outline" size="sm" disabled={page === 0} onclick={() => page--}>Previous</Button>
```

### Visibility

Bind each column to a checkbox item, and wrap its header and cells in an `{#if}` block.

```svelte
<script lang="ts">
  const visible = $state({ status: true, email: true, amount: true });
</script>

<DropdownMenu.CheckboxItem bind:checked={visible.status}>Status</DropdownMenu.CheckboxItem>
```

### Row Selection

Store the ids in a `SvelteSet`, so that the selection survives sorting, filtering and changing pages. `data-state="selected"` highlights the row.

```svelte
<script lang="ts">
  import { SvelteSet } from 'svelte/reactivity';

  const selected = new SvelteSet<string>();
</script>

<Table.Row data-state={selected.has(row.id) ? 'selected' : undefined}>
  <!-- ... -->
</Table.Row>
```

## With TanStack Table

This guide uses **TanStack Table v9**. Install it first:

```bash
npm install @tanstack/svelte-table
```

Put the files below next to each other in the route that shows the table, such as `src/routes/payments`.

### Set up the features

TanStack Table v9 is feature-based: you opt into the behavior you want by declaring it with `tableFeatures()`. Anything you don't register is tree-shaken out of your bundle.

```ts
// data-table-features.ts
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from '@tanstack/svelte-table';

export const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
});

export type DataTableFeatures = typeof features;
```

### Define the columns

Columns define the data that will be displayed, and how it will be formatted, sorted and filtered. Use `accessor` for data columns and `display` for columns without data, such as row actions. Return a component from a header or a cell with `renderComponent`.

```ts
// columns.ts
import { createColumnHelper, renderComponent } from '@tanstack/svelte-table';
import DataTableActions from './data-table-actions.svelte';
import type { DataTableFeatures } from './data-table-features.js';

export type Payment = {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
};

const columnHelper = createColumnHelper<DataTableFeatures, Payment>();

export const columns = columnHelper.columns([
  columnHelper.accessor('status', { header: 'Status' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('amount', { header: 'Amount' }),
  columnHelper.display({
    id: 'actions',
    cell: ({ row }) => renderComponent(DataTableActions, { id: row.original.id }),
  }),
]);
```

The actions are a component that gets the row's `id`:

```svelte
<!-- data-table-actions.svelte -->
<script lang="ts">
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

  let { id }: { id: string } = $props();
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="ghost" size="icon-sm" aria-label="Open menu">
        <EllipsisIcon />
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="end">
    <DropdownMenu.Item onSelect={() => navigator.clipboard.writeText(id)}>
      Copy payment ID
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

### Render the table

`createTable` must be called at the top level of your `<script>`. From there the table manages its own state, and reads such as `table.getRowModel()` are reactive.

```svelte
<!-- data-table.svelte -->
<script lang="ts" generics="TData extends RowData">
  import { createTable, FlexRender, type ColumnDef, type RowData } from '@tanstack/svelte-table';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import { features, type DataTableFeatures } from './data-table-features.js';

  let { data, columns }: { data: TData[]; columns: ColumnDef<DataTableFeatures, TData>[] } =
    $props();

  const table = createTable({
    features,
    get data() {
      return data;
    },
    get columns() {
      return columns;
    },
  });
</script>

<div class="flex flex-col gap-4">
  <Input
    placeholder="Filter emails..."
    value={(table.getColumn('email')?.getFilterValue() as string) ?? ''}
    oninput={(e) => table.getColumn('email')?.setFilterValue(e.currentTarget.value)}
    class="max-w-xs"
  />

  <Table.Root>
    <Table.Header>
      {#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
        <Table.Row>
          {#each headerGroup.headers as header (header.id)}
            <Table.Head colspan={header.colSpan}>
              {#if !header.isPlaceholder}
                <FlexRender {header} />
              {/if}
            </Table.Head>
          {/each}
        </Table.Row>
      {/each}
    </Table.Header>
    <Table.Body>
      {#each table.getRowModel().rows as row (row.id)}
        <Table.Row data-state={row.getIsSelected() && 'selected'}>
          {#each row.getVisibleCells() as cell (cell.id)}
            <Table.Cell>
              <FlexRender {cell} />
            </Table.Cell>
          {/each}
        </Table.Row>
      {:else}
        <Table.Row>
          <Table.Cell colspan={columns.length} class="h-24 text-center">No results.</Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>

  <div class="flex justify-end gap-4">
    <Button
      variant="outline"
      size="sm"
      onclick={() => table.previousPage()}
      disabled={!table.getCanPreviousPage()}
    >
      Previous
    </Button>
    <Button
      variant="outline"
      size="sm"
      onclick={() => table.nextPage()}
      disabled={!table.getCanNextPage()}
    >
      Next
    </Button>
  </div>
</div>
```

Then use it in the page:

```svelte
<!-- +page.svelte -->
<script lang="ts">
  import { columns, type Payment } from './columns.js';
  import DataTable from './data-table.svelte';

  const data: Payment[] = [
    { id: '728ed52f', amount: 100, status: 'pending', email: 'maria@example.com' },
    { id: '489e1d42', amount: 125, status: 'processing', email: 'jordan@example.com' },
  ];
</script>

<DataTable {data} {columns} />
```

See the [TanStack Table documentation](https://tanstack.com/table/latest/docs/framework/svelte/quick-start) for controlled state, server-side data and the full API.

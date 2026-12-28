---
title: Table
description: A responsive table component.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';

  const invoices = [
    { invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
    { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
    { invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
    { invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: '$450.00' },
    { invoice: 'INV005', status: 'Paid', method: 'PayPal', amount: '$550.00' },
    { invoice: 'INV006', status: 'Pending', method: 'Bank Transfer', amount: '$200.00' },
    { invoice: 'INV007', status: 'Unpaid', method: 'Credit Card', amount: '$300.00' },
  ];
</script>

<Table.Root>
  <Table.Caption>A list of your recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-24">Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each invoices as invoice (invoice.invoice)}
      <Table.Row>
        <Table.Cell class="font-bold">{invoice.invoice}</Table.Cell>
        <Table.Cell>{invoice.status}</Table.Cell>
        <Table.Cell>{invoice.method}</Table.Cell>
        <Table.Cell class="text-end tabular-nums">{invoice.amount}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```

## Installation

<InstallCommand name="table" />

## Usage

```svelte
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';
</script>

<Table.Root>
  <Table.Caption>A list of your recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-24">Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell class="font-bold">INV001</Table.Cell>
      <Table.Cell>Paid</Table.Cell>
      <Table.Cell>Credit Card</Table.Cell>
      <Table.Cell class="text-end">$250.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

`Table.Root` draws its own frame, so there is no need to wrap it in a bordered element.

## Footer

Use the `<Table.Footer />` component to add a footer to the table.

```svelte run
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';

  const invoices = [
    { invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
    { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
    { invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
  ];
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-24">Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each invoices as invoice (invoice.invoice)}
      <Table.Row>
        <Table.Cell class="font-bold">{invoice.invoice}</Table.Cell>
        <Table.Cell>{invoice.status}</Table.Cell>
        <Table.Cell>{invoice.method}</Table.Cell>
        <Table.Cell class="text-end tabular-nums">{invoice.amount}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
  <Table.Footer>
    <Table.Row>
      <Table.Cell colspan={3}>Total</Table.Cell>
      <Table.Cell class="text-end tabular-nums">$750.00</Table.Cell>
    </Table.Row>
  </Table.Footer>
</Table.Root>
```

## Actions

A table showing actions for each row using a `<DropdownMenu />` component.

```svelte run
<script lang="ts">
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const products = [
    { name: 'Wireless Mouse', price: '$29.99' },
    { name: 'Mechanical Keyboard', price: '$129.99' },
    { name: 'USB-C Hub', price: '$49.99' },
  ];
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head>Product</Table.Head>
      <Table.Head>Price</Table.Head>
      <Table.Head class="text-end">Actions</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each products as product (product.name)}
      <Table.Row>
        <Table.Cell class="font-bold">{product.name}</Table.Cell>
        <Table.Cell class="tabular-nums">{product.price}</Table.Cell>
        <Table.Cell class="py-1.5 text-end">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Button {...props} variant="ghost" size="icon-sm" aria-label="Open menu">
                  <EllipsisIcon />
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end">
              <DropdownMenu.Item>Edit</DropdownMenu.Item>
              <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item variant="destructive">Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```

## Data Table

You can use the `<Table />` component to build more complex data tables with sorting, filtering and pagination. See the [Data Table](/docs/components/data-table) documentation for more information.

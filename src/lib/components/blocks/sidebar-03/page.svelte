<script lang="ts">
	import AppSidebar from '#lib/components/blocks/sidebar-03/app-sidebar.svelte';
	import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<header class="flex h-14 shrink-0 items-center gap-2 border-b bg-card px-4">
			<Sidebar.Trigger class="-ms-1" />
			<Separator orientation="vertical" class="me-2 data-vertical:h-5 data-vertical:self-auto" />
			<Breadcrumb.Root>
				<Breadcrumb.List>
					<Breadcrumb.Item class="hidden md:block">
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
				<div class="aspect-video rounded-lg border bg-primary shadow-md"></div>
				<div class="aspect-video rounded-lg border bg-chart-2 shadow-md"></div>
				<div class="aspect-video rounded-lg border bg-chart-3 shadow-md"></div>
			</div>
			<div class="min-h-96 flex-1 rounded-lg border bg-card shadow-md"></div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>

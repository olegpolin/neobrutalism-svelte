<script lang="ts">
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CodeIcon from '@lucide/svelte/icons/code';
	import ContrastIcon from '@lucide/svelte/icons/contrast';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import HeroShapes from '#lib/components/hero-shapes.svelte';
	import Seo from '#lib/components/seo.svelte';
	import Showcase from '#lib/components/showcase/showcase.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { components } from '#lib/navigation.js';
	import { themes } from '#lib/themes.js';

	const description =
		'Thick borders, hard shadows and loud colors for Svelte. Copy the components into your project and make them yours.';

	const features = [
		{
			icon: CodeIcon,
			title: 'Your code',
			text: 'Components are copied into your project. The API matches shadcn-svelte, so nothing is new to learn.'
		},
		{
			icon: PaletteIcon,
			title: 'Your colors',
			text: `Pick one of ${themes.length} colors, in one tone or two, and paste a few lines of CSS.`
		},
		{
			icon: ContrastIcon,
			title: 'Everyone can use it',
			text: 'Readable contrast in light and dark mode, full keyboard support and reduced motion.'
		}
	];
</script>

<Seo title="Neobrutalist components for Svelte" {description} />

<section class="relative overflow-hidden border-b-4 paper px-4 py-16 md:py-20">
	<HeroShapes />
	<div
		class="relative mx-auto flex max-w-3xl animate-in flex-col items-center gap-6 text-center duration-300 fade-in slide-in-from-bottom-4"
	>
		<h1 class="text-5xl leading-none font-extrabold tracking-tight text-balance md:text-7xl">
			Build
			<span
				class="inline-block -rotate-2 rounded-lg border-4 bg-primary px-3 pb-1 text-primary-foreground shadow-lg"
			>
				bold
			</span>
			Svelte apps
		</h1>
		<p class="max-w-xl text-lg text-balance md:text-xl">{description}</p>
		<div class="flex flex-wrap justify-center gap-4">
			<Button size="lg" href="/docs/installation">
				Get started <ArrowRightIcon data-icon="inline-end" />
			</Button>
			<Button size="lg" variant="outline" href="/docs/components">
				Browse {components.length} components
			</Button>
		</div>
	</div>
</section>

<section class="mx-auto w-full max-w-7xl px-4 py-12 md:px-6">
	<h2 class="mb-8 text-3xl font-extrabold tracking-tight md:text-4xl">See them together</h2>
	<Showcase />
</section>

<section class="border-y-4 bg-primary text-primary-foreground">
	<div class="mx-auto grid max-w-7xl md:grid-cols-3">
		{#each features as { icon: Icon, title, text } (title)}
			<div
				class="flex flex-col gap-2 px-6 py-10 not-last:border-b-4 md:py-14 md:not-last:border-r-4 md:not-last:border-b-0"
			>
				<Icon class="size-8" />
				<h2 class="text-2xl font-extrabold">{title}</h2>
				<p>{text}</p>
			</div>
		{/each}
	</div>
</section>

<section class="paper px-4 py-16 md:py-20">
	<div class="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
		<h2 class="text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
			Add your first component
		</h2>
		<Button size="lg" href="/docs/installation">
			Get started <ArrowRightIcon data-icon="inline-end" />
		</Button>
	</div>
</section>

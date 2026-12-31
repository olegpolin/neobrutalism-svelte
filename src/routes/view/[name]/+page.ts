import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import { blocks } from '#lib/blocks.js';
import type { EntryGenerator, PageLoad } from './$types';

const pages = import.meta.glob<Component>('/src/lib/components/blocks/*/page.svelte', {
  import: 'default',
});

export const entries: EntryGenerator = () => blocks.map(({ name }) => ({ name }));

export const load: PageLoad = async ({ params }) => {
  const block = blocks.find(({ name }) => name === params.name);
  if (!block) error(404, 'Block not found');
  return { ...block, Block: await pages[`/src/lib/components/blocks/${block.name}/page.svelte`]() };
};

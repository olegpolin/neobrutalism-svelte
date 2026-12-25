# neobrutalism-svelte

Neobrutalist components for Svelte, based on [shadcn-svelte](https://www.shadcn-svelte.com). Thick borders, hard shadows and loud colors, in light and dark mode.

**[neobrutalism-svelte.flenze.com](https://neobrutalism-svelte.flenze.com)**

[![The home page of neobrutalism-svelte](static/showcase.png)](https://neobrutalism-svelte.flenze.com)

## Usage

Set up shadcn-svelte in a SvelteKit project with Tailwind CSS, then add the theme and any component:

```sh
npx shadcn-svelte@latest init --preset b0
npx shadcn-svelte@latest add https://neobrutalism-svelte.flenze.com/r/theme.json
npx shadcn-svelte@latest add https://neobrutalism-svelte.flenze.com/r/button.json
```

See the [installation guide](https://neobrutalism-svelte.flenze.com/docs/installation) for details, and the [themes page](https://neobrutalism-svelte.flenze.com/themes) for more colors.

## Development

```sh
npm install
npm run dev
```

| Path                         | What it holds                                           |
| ---------------------------- | ------------------------------------------------------- |
| `src/lib/components/ui`      | The components                                          |
| `src/lib/components/blocks`  | Whole pages, listed in `src/lib/blocks.ts`              |
| `src/lib/components/charts`  | Chart examples                                          |
| `src/routes/layout.css`      | The theme                                               |
| `src/routes/themes.css`      | The other colors                                        |
| `src/routes/docs/components` | A page for each component. Blocks marked `run` are live |
| `scripts/registry.js`        | Writes `registry.json` from the files above             |

`npm run build` generates the registry in `static/r` and builds the site. Run `npm run check` and `npm run lint` before you open a pull request.

## Credits

Built on [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) and inspired by [neobrutalism.dev](https://www.neobrutalism.dev). Their licenses are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

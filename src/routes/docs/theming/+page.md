---
title: Theming
description: Use CSS variables to change the colors, borders, shadows and corners.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

Components are styled with semantic colors such as `bg-primary` and `text-muted-foreground`. Each one is a CSS variable, so you can change the theme without editing the components.

## Pick a theme

The [themes page](/themes) has twelve colors. Each comes in two color modes:

- **Monochromatic** tints the page with the main color.
- **Duotone** puts the main color on a page of a contrasting color.

Choose one and copy its CSS over the variables in your global stylesheet, or add it with the CLI:

<InstallCommand name="theme-violet-duotone" />

## Colors

Values in `:root` are for light mode and values in `.dark` are for dark mode. These are enough for most themes:

```css title="src/routes/layout.css"
:root {
  --background: oklch(0.935 0.033 295);
  --primary: oklch(0.73 0.15 295);
}

.dark {
  --background: oklch(0.39 0.045 295);
  --primary: oklch(0.73 0.15 295);
  --card: oklch(0.285 0.016 295);
}
```

Several variables follow the others until you set them yourself:

<div class="typeset-scroll">

| Variable      | Used for                              | Default                   |
| ------------- | ------------------------------------- | ------------------------- |
| `--accent`    | Highlighted menu items                | `--primary`               |
| `--secondary` | Quieter buttons and badges            | A tint of `--primary`     |
| `--muted`     | Hover states and placeholders         | A shade of `--background` |
| `--popover`   | Menus, popovers and dialogs           | `--card`                  |
| `--chart-1`   | The first color in charts             | `--primary`               |
| `--sidebar`   | The sidebar, with its other variables | `--card`                  |

</div>

Text on `--primary` is always dark, so choose a main color that is bright enough to read it on.

## Corners

`--radius` sets the corners of every component. Use `0px` for square ones:

```css title="src/routes/layout.css"
:root {
  --radius: 0px;
}
```

## Borders and shadows

Both are part of the Tailwind theme and use `--border` as their color. Change the numbers to make everything heavier or lighter:

```css title="src/routes/layout.css"
@theme inline {
  --default-border-width: 2px;
  --shadow-sm: 2px 2px 0 0 var(--border);
  --shadow-md: 4px 4px 0 0 var(--border);
}
```

See the [shadcn-svelte theming docs](https://www.shadcn-svelte.com/docs/theming) for the full list of variables.

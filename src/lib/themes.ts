// Their colors are in `src/routes/themes.css`.
export const themes = [
	'yellow',
	'orange',
	'red',
	'pink',
	'fuchsia',
	'violet',
	'blue',
	'sky',
	'teal',
	'green',
	'lime',
	'bone'
];

export const radii = ['0px', '5px', '10px'];

const duotone = '-duotone';

/** Splits a theme name into its color and whether it is a duotone. */
export function parseTheme(name?: string) {
	const theme = name || themes[0];
	return { color: theme.replace(duotone, ''), isDuotone: theme.endsWith(duotone) };
}

export function themeName(color: string, isDuotone: boolean) {
	return isDuotone ? color + duotone : color;
}

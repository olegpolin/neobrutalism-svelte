import layoutCss from '../routes/layout.css?raw';
import themesCss from '../routes/themes.css?raw';

export const themes = Array.from(
	themesCss.matchAll(/^\[data-theme\^='(.+)'\]/gm),
	([, name]) => name
);

export const radii = ['0px', '5px', '10px'];

const duotone = '-duotone';

/** Splits a theme name into its color and whether it is a duotone. */
export function parseTheme(theme = themes[0]) {
	return { color: theme.replace(duotone, ''), isDuotone: theme.endsWith(duotone) };
}

export function themeName(color: string, isDuotone: boolean) {
	return isDuotone ? color + duotone : color;
}

function block(css: string, selector: string) {
	const start = css.indexOf(`\n${selector} {`);
	if (start < 0) return '';
	return css.slice(css.indexOf('{', start) + 2, css.indexOf('\n}', start));
}

/** The CSS variables of a theme, ready to paste into a global stylesheet. */
export function themeCode(theme: string, radius: string) {
	const { color } = parseTheme(theme);

	const variables = (base: string, dark: string) =>
		[`${dark}[data-theme^='${color}']`, `${dark}[data-theme='${theme}']`]
			.flatMap((selector) => block(themesCss, selector).split('\n'))
			.filter(Boolean)
			.reduce(
				(css, line) => css.replace(new RegExp(`${line.split(':')[0]}:.*`), line),
				block(layoutCss, base)
			);

	const light = variables(':root', '').replace(/--radius:.*/, `--radius: ${radius};`);
	return `:root {\n${light}\n}\n\n.dark {\n${variables('.dark', '.dark')}\n}`;
}

import layoutCss from '../routes/layout.css?raw';
import themesCss from '../routes/themes.css?raw';

function block(css: string, selector: string) {
	const start = css.indexOf(`${selector} {`) + selector.length + 3;
	return css.slice(start, css.indexOf('\n}', start));
}

export const themes = Array.from(
	themesCss.matchAll(/^\[data-theme='(.+)'\]/gm),
	([, name]) => name
);

export const radii = ['0px', '5px', '10px'];

/** The CSS variables of a theme, ready to paste into a global stylesheet. */
export function themeCode(name: string, radius: string) {
	const merge = (base: string, overrides: string) =>
		overrides
			.split('\n')
			.reduce(
				(css, line) => css.replace(new RegExp(`\\t${line.trim().split(':')[0]}:.*`), line),
				base
			);

	const light = merge(block(layoutCss, ':root'), block(themesCss, `\n[data-theme='${name}']`));
	const dark = merge(block(layoutCss, '.dark'), block(themesCss, `.dark[data-theme='${name}']`));
	return `:root {\n${light.replace(/--radius:.*/, `--radius: ${radius};`)}\n}\n\n.dark {\n${dark}\n}`;
}

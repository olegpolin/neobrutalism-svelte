import layoutCss from '../routes/layout.css?raw';
import themesCss from '../routes/themes.css?raw';
import { parseTheme } from '#lib/themes.js';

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
        block(layoutCss, base),
      );

  const light = variables(':root', '').replace(/--radius:.*/, `--radius: ${radius};`);
  return `:root {\n${light}\n}\n\n.dark {\n${variables('.dark', '.dark')}\n}`;
}

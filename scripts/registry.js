// Writes registry.json from the components, their docs pages and the theme.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { blocks } from '../src/lib/blocks.ts';
import { siteConfig } from '../src/lib/config.ts';
import { themes } from '../src/lib/themes.ts';

const read = (path) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
const withoutComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

const layoutCss = withoutComments(read('src/routes/layout.css'));
const themesCss = withoutComments(read('src/routes/themes.css'));

/** Turns the CSS block after `selector` into a nested object. */
function parseBlock(css, selector) {
  const body = css.slice(css.indexOf(`${selector} {`) + selector.length + 2);
  const root = {};
  const stack = [root];
  for (const [, text, end] of body.matchAll(/([^;{}]*)([;{}])/g)) {
    const block = stack.at(-1);
    const rule = text.trim().replace(/\s+/g, ' ');
    if (end === '}' && stack.length === 1) return root;
    if (end === '}') stack.pop();
    else if (end === '{') stack.push((block[rule] = {}));
    else if (rule.startsWith('@')) block[rule] = {};
    else block[rule.slice(0, rule.indexOf(':'))] = rule.slice(rule.indexOf(':') + 1).trim();
  }
}

const cssVars = (css, selector) =>
  Object.fromEntries(
    Object.entries(parseBlock(css, selector)).map(([name, value]) => [name.slice(2), value]),
  );

/** Lists the other registry items that a set of files imports. */
function dependencies(paths, self) {
  const code = paths.map(read).join('\n');
  const imports = code.matchAll(/'#lib\/(?:components\/ui\/|hooks\/|(?=[\w-]+\.js'))([\w-]+)/g);
  const names = new Set(Array.from(imports, ([, name]) => name));
  names.delete(self);
  // `init` has already added it.
  names.delete('utils');
  return Array.from(names, (name) => `local:${name}`).sort();
}

const fonts = ['@fontsource-variable/dm-sans', '@fontsource-variable/geist-mono'];

// A new project already has every dark variable, so all of them are written.
const { radius, ...light } = cssVars(layoutCss, ':root');
const dark = { ...light, ...cssVars(layoutCss, '.dark') };

// The CLI only knows plain colors, so variables that refer to others are added as CSS.
const plain = (variables) =>
  Object.fromEntries(Object.entries(variables).filter(([, value]) => value.startsWith('oklch')));
const references = (variables) =>
  Object.fromEntries(
    Object.entries(variables)
      .filter(([, value]) => !value.startsWith('oklch'))
      .map(([name, value]) => [`--${name}`, value]),
  );

const theme = {
  name: 'theme',
  type: 'registry:theme',
  title: 'Theme',
  description: 'The neobrutalism colors, borders, shadows and fonts.',
  dependencies: fonts,
  registryDependencies: [],
  cssVars: {
    theme: cssVars(layoutCss, '@theme inline'),
    light: { radius, ...plain(light) },
    dark: plain(dark),
  },
  css: {
    ...Object.fromEntries(fonts.map((font) => [`@import '${font}'`, {}])),
    ':root': references(light),
    '.dark': references(dark),
    '@layer base': parseBlock(layoutCss, '@layer base'),
  },
  files: [],
};

const colors = themes
  .flatMap((name) => [name, `${name}-duotone`])
  .map((theme) => {
    const [name] = theme.split('-');
    const variables = (dark) =>
      Object.assign(
        cssVars(themesCss, `\n${dark}[data-theme^='${name}']`),
        theme !== name && cssVars(themesCss, `\n${dark}[data-theme='${theme}']`),
      );
    return {
      name: `theme-${theme}`,
      type: 'registry:theme',
      title: `${name[0].toUpperCase()}${theme.slice(1).replace('-', ' ')} theme`,
      description: `The ${theme.replace('-', ' ')} colors of the theme.`,
      registryDependencies: [],
      cssVars: {
        light: variables(''),
        dark: { ...variables(''), ...variables('.dark') },
      },
      files: [],
    };
  });

const ui = readdirSync('src/lib/components/ui').map((name) => {
  const paths = readdirSync(`src/lib/components/ui/${name}`).map(
    (file) => `src/lib/components/ui/${name}/${file}`,
  );
  const docs = `src/routes/docs/components/${name}/+page.md`;
  const [, title, description] = existsSync(docs)
    ? read(docs).match(/^title: (.+)\ndescription: (.+)$/m)
    : [];
  return {
    name,
    type: 'registry:ui',
    title,
    description,
    // The highlighting hook is optional for the code block, but its docs use it.
    registryDependencies: dependencies(paths, name).concat(
      name === 'code-block' ? 'local:use-highlighted-code' : [],
    ),
    files: paths.map((path) => ({ path, type: 'registry:file' })),
  };
});

const shared = [
  ...readdirSync('src/lib/hooks').map((file) => [`src/lib/hooks/${file}`, 'registry:hook']),
  ['src/lib/highlighter.ts', 'registry:lib'],
].map(([path, type]) => {
  const name = path.split('/').at(-1).split('.')[0];
  return {
    name,
    type,
    registryDependencies: dependencies([path], name),
    files: [{ path, type }],
  };
});

const pages = blocks.map(({ name, title, description }) => {
  const paths = readdirSync(`src/lib/components/blocks/${name}`).map(
    (file) => `src/lib/components/blocks/${name}/${file}`,
  );
  return {
    name,
    type: 'registry:block',
    title,
    description,
    registryDependencies: dependencies(paths),
    files: paths.map((path) =>
      path.endsWith('/page.svelte')
        ? { path, type: 'registry:page', target: `${name}/+page.svelte` }
        : { path, type: 'registry:component', target: path.split('/blocks/')[1] },
    ),
  };
});

const charts = readdirSync('src/lib/components/charts').map((file) => {
  const path = `src/lib/components/charts/${file}`;
  return {
    name: file.replace('.svelte', ''),
    type: 'registry:block',
    registryDependencies: dependencies([path]),
    files: [{ path, type: 'registry:component', target: `charts/${file}` }],
  };
});

const all = {
  name: 'all',
  type: 'registry:style',
  title: 'All components',
  description: 'The theme and every component.',
  registryDependencies: ['local:theme', ...ui.map(({ name }) => `local:${name}`)],
  files: [],
};

const registry = {
  $schema: 'https://shadcn-svelte.com/schema/registry.json',
  name: siteConfig.name,
  homepage: siteConfig.url,
  aliases: {
    lib: '#lib',
    ui: '#lib/components/ui',
    // The blocks only, or the CLI would write imports of `ui` as `components/ui`.
    components: '#lib/components/blocks',
    utils: '#lib/utils',
    hooks: '#lib/hooks',
  },
  items: [all, theme, ...colors, ...ui, ...shared, ...pages, ...charts],
};

writeFileSync('registry.json', JSON.stringify(registry, null, '\t'));

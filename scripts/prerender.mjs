// Injects the server-rendered page into dist/index.html, so search engines
// and link previews see the full content without running JavaScript.
// Runs after `vite build` and `vite build --ssr` (see "build" in package.json).

import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const indexPath = fileURLToPath(new URL('dist/index.html', root));
const ssrDir = fileURLToPath(new URL('dist-ssr/', root));

const { render } = await import(pathToFileURL(`${ssrDir}entry-server.js`).href);

const template = readFileSync(indexPath, 'utf8');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

writeFileSync(indexPath, template.replace(placeholder, `<div id="root">${render()}</div>`));
rmSync(ssrDir, { recursive: true, force: true });

console.log('prerender: wrote full page HTML into dist/index.html');

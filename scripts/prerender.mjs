// Bakes the rendered React app into dist/index.html so search engines and
// link previews get the full page content without running JavaScript.
// Runs after `vite build` and `vite build --ssr` (see the "build" script).
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'dist', 'index.html');
const ssrDir = path.join(root, 'dist-ssr');

const template = await readFile(htmlPath, 'utf8');
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const placeholder = '<!--app-html-->';
if (!template.includes(placeholder)) {
  throw new Error(`Missing ${placeholder} in dist/index.html`);
}

await writeFile(htmlPath, template.replace(placeholder, render()));
await rm(ssrDir, { recursive: true, force: true });

console.log('Prerendered dist/index.html');

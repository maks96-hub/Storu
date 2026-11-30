// Build: bundles the lazy 3D studio, then writes a minified, deployable copy of the site to dist/.
import { build, transform } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';

const DIST = 'dist';

// 1. Bundle three.js + loaders into one on-demand script (tree-shaken, minified).
await build({
  entryPoints: ['assets/js/src/studio.js'],
  outfile: 'assets/js/studio.js',
  bundle: true, minify: true, format: 'iife', target: 'es2019', legalComments: 'none',
});

// 2. Fresh dist/.
await rm(DIST, { recursive: true, force: true });
await mkdir(`${DIST}/assets/js`, { recursive: true });
await mkdir(`${DIST}/assets/css`, { recursive: true });
await mkdir(`${DIST}/assets/img`, { recursive: true });

const css = await readFile('assets/css/main.css', 'utf8');
await writeFile(`${DIST}/assets/css/main.css`, (await transform(css, { loader: 'css', minify: true })).code);

const js = await readFile('assets/js/main.js', 'utf8');
await writeFile(`${DIST}/assets/js/main.js`, (await transform(js, { loader: 'js', minify: true, target: 'es2019' })).code);
await cp('assets/js/studio.js', `${DIST}/assets/js/studio.js`);
await cp('assets/models', `${DIST}/assets/models`, { recursive: true });

for (const f of await readdir('assets/img')) {
  if (f.endsWith('.webp')) await cp(`assets/img/${f}`, `${DIST}/assets/img/${f}`);
}

const html = (await readFile('index.html', 'utf8'))
  .replace(/<!--(?!\[)[\s\S]*?-->/g, '')
  .replace(/\n\s+/g, '\n')
  .replace(/>\n</g, '><');
await writeFile(`${DIST}/index.html`, html);

const size = async dir => {
  let total = 0;
  for (const e of await readdir(dir, { withFileTypes: true, recursive: true })) {
    if (e.isFile()) total += (await readFile(`${e.parentPath ?? e.path}/${e.name}`)).length;
  }
  return total;
};
console.log(`dist/ ready: ${(await size(DIST) / 1024).toFixed(0)} KB total`);

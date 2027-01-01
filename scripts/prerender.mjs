// Runs after `vite build`: renders the app to HTML and puts it in dist/index.html.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { build } from 'vite';

const out = new URL('../dist-ssr/', import.meta.url);
const page = new URL('../dist/index.html', import.meta.url);
const marker = '<!--app-html-->';

await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/prerender.tsx',
    outDir: 'dist-ssr',
    copyPublicDir: false,
    rollupOptions: { input: 'src/prerender.tsx' },
  },
});

const entry = readdirSync(out).find((f) => f.startsWith('prerender.'));
const { render } = await import(new URL(entry, out).href);

const html = readFileSync(page, 'utf8');
if (!html.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`);
writeFileSync(
  page,
  html.replace(marker, () => render()),
);
rmSync(out, { recursive: true });
console.log('Pre-rendered dist/index.html');

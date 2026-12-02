import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

/**
 * Prerenders every public route into dist/<path>/index.html so search engines,
 * Bing and AI crawlers receive the page content and metadata in plain HTML
 * without executing JavaScript.
 */
const root = process.cwd();
const distDir = path.resolve(root, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('[prerender] dist/index.html not found — run "vite build" first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

const { ROUTES } = await vite.ssrLoadModule('/src/seo/routes.ts');
const { render, renderHead } = await vite.ssrLoadModule('/src/entry-server.tsx');

const injectHead = (html, head) => {
  if (html.includes('<!--seo-head-->')) return html.replace('<!--seo-head-->', head);
  return html.replace('</head>', `    ${head}\n  </head>`);
};

const injectBody = (html, body) => {
  if (html.includes('<!--app-html-->')) return html.replace('<!--app-html-->', () => body);
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
};

let rendered = 0;
for (const route of ROUTES) {
  try {
    const html = injectBody(injectHead(template, renderHead(route.page)), render(route.page));
    const outputDir = route.path === '/' ? distDir : path.join(distDir, route.path.replace(/^\/|\/$/g, ''));
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'index.html'), html, 'utf8');
    rendered += 1;
    console.log(`[prerender] ${route.path}`);
  } catch (error) {
    console.error(`[prerender] failed for ${route.path}:`, error);
    process.exitCode = 1;
  }
}

await vite.close();
console.log(`[prerender] ${rendered}/${ROUTES.length} routes written to dist/`);

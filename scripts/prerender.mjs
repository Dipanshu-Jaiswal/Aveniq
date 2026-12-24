import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, routesToPrerender } from '../dist-server/entry-server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

for (const route of routesToPrerender) {
  const { html, seo, canonical, structuredData } = render(route.path);
  const titleEscaped = escapeHtml(seo.title);
  const descEscaped = escapeHtml(seo.description);
  const canonicalEscaped = escapeHtml(canonical);
  const jsonLdScripts = structuredData
    .map(
      (item) =>
        `<script type="application/ld+json" data-aveniq-ld="true">${JSON.stringify(item)}</script>`
    )
    .join('\n    ');

  let pageHtml = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEscaped}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${descEscaped}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${canonicalEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${titleEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${descEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${canonicalEscaped}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${titleEscaped}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${descEscaped}" />`
    )
    .replace('<!--seo-head-->', jsonLdScripts)
    .replace('<!--app-html-->', html);

  const outFile =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pageHtml, 'utf-8');
  console.log(`Pre-rendered ${route.path} -> ${path.relative(rootDir, outFile)}`);
}

fs.rmSync(serverDir, { recursive: true, force: true });

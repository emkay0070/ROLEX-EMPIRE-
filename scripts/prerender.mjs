import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applySeoToHtml(template, meta, appHtml) {
  let html = template;

  const title = escapeHtmlText(meta.title);
  const descAttr = escapeHtmlAttr(meta.description);
  const titleAttr = escapeHtmlAttr(meta.title);
  const urlAttr = escapeHtmlAttr(meta.canonicalUrl);
  const robotsAttr = escapeHtmlAttr(meta.robots);
  const jsonLd = JSON.stringify(meta.jsonLd);

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${urlAttr}" />`,
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${descAttr}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${titleAttr}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${descAttr}" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${urlAttr}" />`,
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${titleAttr}" />`,
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${descAttr}" />`,
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${jsonLd}</script>`,
  );

  if (/<meta name="robots"/i.test(html)) {
    html = html.replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robotsAttr}" />`,
    );
  } else {
    html = html.replace(
      /<\/head>/i,
      `    <meta name="robots" content="${robotsAttr}" />\n  </head>`,
    );
  }

  // Inject prerendered markup inside <div id="root"></div> (preserve asset tags & AdSense tags intact)
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Expected <div id="root"></div> placeholder in dist/index.html');
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return html;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}`);
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { renderRoute, PRERENDER_ROUTES, ROUTE_SEO } = ssrModule;

  for (const route of PRERENDER_ROUTES) {
    const meta = ROUTE_SEO[route];
    const appHtml = renderRoute(route);
    const fullHtml = applySeoToHtml(template, meta, appHtml);

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf8');
    console.log(`[prerender] ${route} -> ${path.relative(ROOT_DIR, outPath)} (${fullHtml.length} bytes)`);
  }

  // Remove temporary SSR bundle
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});

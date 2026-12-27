/**
 * Emits robots.txt, sitemap.xml, site.webmanifest and 404.html at build time,
 * generated from src/data/site.ts so the domain/name live in one place.
 */
import type { Plugin } from 'vite';
import type { Site } from '../src/data/site.ts';

const PAGES = ['', 'privacy/', 'terms/', 'refund/'];

export function seoFiles(site: Site): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
      });

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          PAGES.map(
            (p) =>
              `  <url><loc>${site.url}/${p}</loc><lastmod>${today}</lastmod><priority>${p ? '0.5' : '1.0'}</priority></url>`,
          ).join('\n') +
          `\n</urlset>\n`,
      });

      this.emitFile({
        type: 'asset',
        fileName: 'site.webmanifest',
        source: JSON.stringify(
          {
            name: site.name,
            short_name: site.name,
            description: site.seo.description,
            start_url: './',
            display: 'standalone',
            background_color: '#ffffff',
            theme_color: site.seo.themeColor,
            icons: [
              { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            ],
          },
          null,
          2,
        ),
      });

      // GitHub Pages serves 404.html for unknown paths. Self-contained (inline styles) so it
      // renders at any depth; the home link works on both username.github.io/repo/ and custom domains.
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found — ${site.name}</title><meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Poppins:wght@600&display=swap" rel="stylesheet">
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f8fd;font-family:Inter,system-ui,sans-serif;color:#1a1c25;padding:24px;box-sizing:border-box;text-align:center}
.code{font-family:Poppins,sans-serif;font-weight:600;font-size:96px;line-height:1;letter-spacing:-.04em;background:linear-gradient(100deg,#2560e9,#33b5f7);-webkit-background-clip:text;background-clip:text;color:transparent;margin:0}
h1{font-family:Poppins,sans-serif;font-weight:600;font-size:24px;margin:16px 0 8px}p{color:#64708a;margin:0 0 28px}
a{display:inline-block;background:#2560e9;color:#fff;text-decoration:none;font-family:Poppins,sans-serif;font-weight:600;font-size:14px;padding:13px 24px;border-radius:999px;box-shadow:0 12px 32px -8px rgba(37,96,233,.55)}
</style></head><body><main><p class="code">404</p><h1>This page took a wrong turn</h1><p>The page you’re looking for doesn’t exist or has moved.</p><a id="home" href="/">Back to ${site.name}</a></main>
<script>if(location.hostname.endsWith(".github.io")){var s=location.pathname.split("/")[1];if(s)document.getElementById("home").href="/"+s+"/"}</script></body></html>
`,
      });

      // Stops GitHub Pages from running Jekyll over the build output.
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
    },
  };
}

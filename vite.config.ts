import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { htmlPartials } from './build/html-partials.ts';
import { buildSchema } from './build/schema.ts';
import { seoFiles } from './build/seo-files.ts';
import { site } from './src/data/site.ts';
import { content } from './src/data/content.ts';
import { icons } from './src/data/icons.ts';

const r = (p: string) => resolve(import.meta.dirname, p);

export default defineConfig({
  // Relative base so the build works on any GitHub Pages URL
  // (username.github.io/repo/ or a custom domain) without changes.
  base: './',
  plugins: [
    htmlPartials({
      partialsDir: r('src/partials'),
      data: {
        site,
        ...content,
        icons,
        year: new Date().getFullYear(),
        schemaJson: buildSchema(site, content.faqs),
      },
    }),
    tailwindcss(),
    seoFiles(site),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/js/[name]-[hash].js',
        chunkFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (info) =>
          info.names?.some((n) => n.endsWith('.css')) ? 'assets/css/megaplus-[hash][extname]' : 'assets/[name]-[hash][extname]',
      },
      input: {
        main: r('index.html'),
        privacy: r('privacy/index.html'),
        terms: r('terms/index.html'),
        refund: r('refund/index.html'),
      },
    },
  },
});

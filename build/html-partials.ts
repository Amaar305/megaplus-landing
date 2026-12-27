/**
 * html-partials — a tiny, dependency-free Vite plugin that lets plain HTML pages be
 * composed from reusable partials and data, then emitted as fully static HTML
 * (ideal for GitHub Pages and for crawlers/payment-provider reviews).
 *
 * Syntax (inside any .html page or partial):
 *   <!-- @include sections/hero -->             insert src/partials/sections/hero.html
 *   <!-- @include ui/logo { "tone": "light" } -->  include with local variables
 *   <!-- @each services as item --> … <!-- @endeach -->   loop (also exposes `index`, `number`)
 *   <!-- @if site.rcNumber --> … <!-- @endif -->          render only when truthy
 *   {{ path.to.value }}    HTML-escaped value
 *   {{{ path.to.value }}}  raw value (e.g. SVG icons)
 *   {{ root }}             relative path from the current page to the site root ("./", "../")
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';

type Ctx = Record<string, unknown>;

interface Options {
  partialsDir: string;
  data: Ctx;
}

const INCLUDE_RE = /<!--\s*@include\s+([\w./-]+)\s*(\{[\s\S]*?\})?\s*-->/g;
const BLOCK_RE = /<!--\s*@(each|if)\s+([^>]*?)\s*-->|<!--\s*@(endeach|endif)\s*-->/g;

const escapeHtml = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function lookup(ctx: Ctx, expr: string): unknown {
  return expr
    .trim()
    .split('.')
    .reduce<unknown>((acc, key) => (acc == null ? undefined : (acc as Ctx)[key]), ctx);
}

function interpolate(src: string, ctx: Ctx): string {
  return src
    .replace(/\{\{\{\s*([\w.]+)\s*\}\}\}/g, (_, p) => String(lookup(ctx, p) ?? ''))
    .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => escapeHtml(lookup(ctx, p)));
}

/** Resolve @each / @if blocks (supports nesting), then interpolate what's left. */
function renderBlocks(src: string, ctx: Ctx): string {
  BLOCK_RE.lastIndex = 0;
  const open = BLOCK_RE.exec(src);
  if (!open) return interpolate(src, ctx);
  if (open[3]) throw new Error(`html-partials: unexpected <!-- @${open[3]} -->`);

  const kind = open[1];
  const arg = open[2];
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = BLOCK_RE.exec(src))) {
    if (m[1]) depth++;
    else if (--depth === 0) break;
  }
  if (!m) throw new Error(`html-partials: unclosed <!-- @${kind} ${arg} -->`);

  const before = src.slice(0, open.index);
  const inner = src.slice(open.index + open[0].length, m.index);
  const after = src.slice(m.index + m[0].length);

  let rendered = '';
  if (kind === 'each') {
    const [listExpr, alias = 'item'] = arg.split(/\s+as\s+/);
    const list = lookup(ctx, listExpr);
    if (!Array.isArray(list)) throw new Error(`html-partials: "${listExpr}" is not an array`);
    rendered = list
      .map((item, index) => renderBlocks(inner, { ...ctx, [alias.trim()]: item, index, number: index + 1 }))
      .join('');
  } else {
    const negate = arg.startsWith('!');
    const value = lookup(ctx, negate ? arg.slice(1) : arg);
    const truthy = Array.isArray(value) ? value.length > 0 : Boolean(value);
    if (truthy !== negate) rendered = renderBlocks(inner, ctx);
  }

  return interpolate(before, ctx) + rendered + renderBlocks(after, ctx);
}

function expandIncludes(src: string, dir: string, ctx: Ctx, trail: string[] = []): string {
  return src.replace(INCLUDE_RE, (_, name: string, json?: string) => {
    if (trail.includes(name)) throw new Error(`html-partials: circular include ${[...trail, name].join(' → ')}`);
    const file = path.join(dir, name.endsWith('.html') ? name : `${name}.html`);
    if (!fs.existsSync(file)) throw new Error(`html-partials: partial not found: ${file}`);
    const params: Ctx = json ? JSON.parse(json) : {};
    for (const [k, v] of Object.entries(params)) if (typeof v === 'string') params[k] = v.replace(/\{\{\{?\s*([\w.]+)\s*\}?\}\}/g, (_, p) => String(lookup(ctx, p) ?? ''));
    const locals = { ...ctx, ...params };
    const body = expandIncludes(fs.readFileSync(file, 'utf8'), dir, locals, [...trail, name]);
    return renderBlocks(body, locals);
  });
}

export function htmlPartials({ partialsDir, data }: Options): Plugin {
  let root = process.cwd();
  return {
    name: 'html-partials',
    enforce: 'pre',
    configResolved(config) {
      root = config.root;
    },
    configureServer(server: ViteDevServer) {
      server.watcher.add(partialsDir);
      server.watcher.on('change', (file) => {
        if (path.resolve(file).startsWith(path.resolve(partialsDir))) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        const depth = path.relative(root, path.dirname(filename)).split(path.sep).filter(Boolean).length;
        const ctx: Ctx = { ...data, root: depth ? '../'.repeat(depth) : './' };
        return renderBlocks(expandIncludes(html, partialsDir, ctx), ctx);
      },
    },
  };
}

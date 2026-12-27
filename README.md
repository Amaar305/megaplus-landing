# MegaPlus — Landing Page

Marketing site for **MegaPlus — VTU & Data Services**. Static HTML + Tailwind CSS v4 + TypeScript, built with Vite and hosted free on GitHub Pages.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally
```

## Project structure

```
index.html                 Landing page (composes sections)
privacy/ terms/ refund/    Legal pages (index.html each → /privacy/, /terms/, /refund/)
public/                    Copied as-is: favicons, app icons, og-image.png, brand/ logo files
build/
  html-partials.ts         Tiny Vite plugin: @include / @each / @if + {{ tokens }}
  schema.ts                JSON-LD (Organization, WebSite, FAQPage)
  seo-files.ts             Generates robots.txt, sitemap.xml, site.webmanifest, 404.html, .nojekyll
src/
  data/
    site.ts                ★ Business details: name, URL, contacts, app links, RC number, socials
    content.ts             ★ Copy: services, stats, pricing, features, testimonials, FAQs
    icons.ts               Inline SVG icon set
  partials/
    layout/                head, header (nav), footer
    sections/              hero, billers, services, funding, how-it-works, pricing, features, testimonials, faq, cta, contact
    ui/                    logo, mark (vector logo), phone mockup, star
    legal/                 legal hero, TOC and content for each policy
  styles/                  main.css (entry), theme.css (brand tokens), base, components, animations, legal
  ts/
    main.ts / legal.ts     Page entries
    modules/               header, reveal, counters, faq, tabs, copy, credit-feed, contact-form, toc
```

Most edits happen in **`src/data/site.ts`** and **`src/data/content.ts`**. Every page reads from them at build time.

## Partial syntax

```html
<!-- @include sections/hero -->
<!-- @include ui/logo { "id": "mp-nav", "tone": "dark" } -->
<!-- @each services as s --> {{ s.title }} {{{ s.icon }}} <!-- @endeach -->
<!-- @if site.rcNumber --> RC {{ site.rcNumber }} <!-- @endif -->
{{ root }}   relative path to the site root ("./" or "../")
```

`{{ }}` escapes HTML, `{{{ }}}` inserts raw HTML (icons). The output is plain static HTML, so it's readable by search engines and payment-provider reviewers without running JavaScript.

## Brand

| Token | Hex | Source |
| --- | --- | --- |
| `brand-600` (primary) | `#2560E9` | Back tile + "Plus!" wordmark |
| `aqua-400` (secondary) | `#33B5F7` | Front tile |
| `brand-700` | `#1B47DB` | Tile overlap |
| `ink` | `#1A1C25` | "Mega" wordmark |

Fonts: **Poppins** (headings and logo) and **Inter** (body). Logo files are in `public/brand/` (SVG mark, PNG logo on light and dark backgrounds).

## Deploying to GitHub Pages (free)

1. Push this project to a GitHub repository (branch `main`).
2. In the repository, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes the site.

The site is served at `https://<username>.github.io/<repo>/`. All asset paths are relative, so it works there and on a custom domain with no changes.

**Custom domain (recommended for payment providers):** add the domain under Settings → Pages, create a `public/CNAME` file containing just the domain (e.g. `megaplus.com.ng`), and set `url` in `src/data/site.ts` to match. `url` is used for canonical tags, social previews and the sitemap.

## Before going live

- [ ] `src/data/site.ts`: real domain, email, phone, WhatsApp, address, RC number, app/store links, socials
- [ ] `src/data/content.ts`: replace the **sample pricing** and **sample testimonials** (or turn them off with `site.show`)
- [ ] Have the client review the Privacy Policy, Terms and Refund Policy
- [ ] Optional: set `contact.formEndpoint` (e.g. Formspree). Without it, the contact form opens the visitor's email app.

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MegaPlus — site configuration
 *  Edit business details here. Every page (landing + legal) reads from this file
 *  at build time, so a change here updates the whole site.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'MegaPlus',
  legalName: 'MegaPlus Digital Services',
  tagline: 'VTU & Data Services',

  /** Absolute production URL (no trailing slash). Used for canonical/OG tags and the sitemap. */
  url: 'https://amaar305.github.io/megaplus-landing',

  /** App store links used by the download section. Every "Download" / "Get started" button scrolls there. */
  androidUrl: '#',
  iosUrl: '#',

  /** Corporate Affairs Commission registration number — shown in the footer when set. */
  rcNumber: '',

  contact: {
    email: 'megaplus2026@gmail.com',
    phone: '+234 706 710 4718',
    /** Second line, shown next to the main number (leave empty to hide). */
    phone2: '+234 704 234 4023',
    /** Digits only, international format, used for wa.me links. */
    whatsapp: '2347067104718',
    address: 'Rijiyar Zaki, Kano State, Nigeria',
    hours: 'Support available 24/7',
    /**
     * Optional form backend (e.g. https://formspree.io/f/xxxx). GitHub Pages has no server,
     * so when this is empty the contact form opens the visitor's email app instead.
     */
    formEndpoint: '',
  },

  social: {
    x: '',
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  seo: {
    title: 'MegaPlus — Cheap Data, Airtime & Bill Payments in Nigeria',
    description:
      'Buy cheap data and airtime, pay electricity and cable TV bills, and get exam pins instantly. Fund your MegaPlus wallet 24/7 with your own dedicated bank account number.',
    keywords:
      'cheap data, VTU, buy data, airtime, MTN data, Airtel data, Glo data, 9mobile, electricity bill, DStv, GOtv, exam pins, Nigeria',
    themeColor: '#2560E9',
  },

  legal: {
    lastUpdated: 'December 27, 2026',
  },

  /** Toggle sections without touching markup. */
  show: {
    pricing: true,
    testimonials: true,
  },
};

export type Site = typeof site;

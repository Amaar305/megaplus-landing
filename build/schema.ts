/** JSON-LD structured data for the landing page (Organization, WebSite, FAQPage). */
import type { Site } from '../src/data/site.ts';

interface Faq {
  question: string;
  answer: string;
}

export function buildSchema(site: Site, faqs: Faq[]): string {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#org`,
      name: site.name,
      legalName: site.legalName,
      url: `${site.url}/`,
      logo: `${site.url}/brand/megaplus-logo.png`,
      email: site.contact.email,
      telephone: site.contact.phone,
      address: { '@type': 'PostalAddress', streetAddress: site.contact.address, addressCountry: 'NG' },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: site.contact.phone,
        email: site.contact.email,
        contactType: 'customer service',
        areaServed: 'NG',
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      description: site.seo.description,
      publisher: { '@id': `${site.url}/#org` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  // Escape "<" so the JSON can never close the surrounding <script> tag.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\u003c');
}

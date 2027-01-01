const site = 'https://astrovasystems.com';
const org = { '@id': `${site}/#organization` };

const services = [
  ['Local SEO', 'local-seo'],
  ['Google Ads Management', 'google-ads'],
  ['Meta Ads Management', 'meta-ads'],
  ['Website Design', 'website-design'],
  ['Lead Systems and CRM Automation', 'lead-systems'],
];

export function homeSchema(faq) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org['@id'],
        name: 'Astrova Systems',
        url: `${site}/`,
        logo: `${site}/images/astrova-logo.png`,
        image: `${site}/images/og-default.jpg`,
        description:
          'Digital marketing agency for auto detailing, window tinting, ceramic coating and paint protection film businesses. Services include local SEO, Google Ads, Meta Ads, website design and lead management systems.',
        founder: { '@type': 'Person', name: 'Zico Azab' },
        areaServed: { '@type': 'Country', name: 'United States' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Marketing services',
          itemListElement: services.map(([name, slug]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, url: `${site}/services/${slug}/`, provider: org },
          })),
        },
      },
      { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: 'Astrova Systems', publisher: org },
      { '@type': 'WebPage', '@id': `${site}/#webpage`, url: `${site}/`, name: 'Auto Detailing & Window Tint Marketing Agency | Astrova Systems', isPartOf: { '@id': `${site}/#website` }, about: org },
      {
        '@type': 'FAQPage',
        '@id': `${site}/#faq`,
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

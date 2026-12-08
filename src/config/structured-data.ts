/**
 * JSON-LD for the homepage: tells search engines who this site belongs to
 * and which profiles are the same person.
 */
import { site } from './site';
import { expertise } from './expertise';

export function homepageStructuredData(siteUrl: URL | string) {
  const url = new URL('/', siteUrl).href;
  const personId = `${url}#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        alternateName: site.fullName,
        givenName: 'Syed Hassan',
        familyName: 'Ali',
        jobTitle: site.seoRole,
        description: site.description,
        url,
        image: new URL('/og-image.png', siteUrl).href,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
        knowsAbout: expertise.themes.map((theme) => theme.title),
        sameAs: [site.social.linkedin, site.social.github],
      },
      {
        '@type': 'WebSite',
        '@id': `${url}#website`,
        name: site.name,
        url,
        inLanguage: 'en',
        author: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: site.seoTitle,
        description: site.seoDescription,
        isPartOf: { '@id': `${url}#website` },
        mainEntity: { '@id': personId },
      },
    ],
  };
}

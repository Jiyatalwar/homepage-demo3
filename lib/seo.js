export const SITE = 'https://binaryglobal.com';

/** Build a Next.js metadata object with canonical, Open Graph and Twitter card.
 *  Every page in this app gets all three — the live site has none of them. */
export function pageMeta({ title, description, path = '/' }) {
  const url = SITE + (path === '/' ? '' : path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'Binary Global', title, description, url },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Binary Global Limited',
  url: SITE,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'C-145, Okhla Phase-1',
    addressLocality: 'New Delhi',
    postalCode: '110020',
    addressCountry: 'IN',
  },
  telephone: '+91-11-40140000',
  email: 'contact@binaryglobal.com',
  sameAs: [
    'https://www.linkedin.com/company/binaryglobal',
    'https://www.youtube.com/@binaryglobal',
    'https://twitter.com/binaryglobaldel',
  ],
};

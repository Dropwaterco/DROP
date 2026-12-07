export const SITE_URL = 'https://www.rawous.com';
export const SITE_NAME = 'Rawous';
export const HOME_TITLE = 'Rawous | Premium Canned Water in India';
export const HOME_DESCRIPTION = 'Meet Rawous, an Indian premium canned water brand. Discover still and functional water in recyclable aluminium cans, launching in 2027. Join the Rawous waitlist.';

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: ['Rawous Water', 'rawous.com'],
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

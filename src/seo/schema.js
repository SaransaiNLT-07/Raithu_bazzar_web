/** schema.org data. Only facts returned by the backend go in here. */
import { SITE_URL, absolute } from './head.js';

export const organization = () => ({
  '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Raithu Bazar', slogan: 'Know your farmer. Value every harvest.',
  url: absolute('/'), logo: absolute('/images/logo.webp'),
});

export const website = () => ({
  '@type': 'WebSite', name: 'Raithu Bazar', url: absolute('/'), inLanguage: 'en-IN',
});

export const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const itemList = (name, paths) => ({
  '@type': 'ItemList', name,
  itemListElement: paths.map((path, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(path) })),
});

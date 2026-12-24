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

export const productSchema = (p) => ({
  '@type': 'Product', name: p.name, description: p.description || p.short_description, category: p.category.name,
  ...(p.image ? { image: [p.image] } : {}),
  brand: { '@type': 'Brand', name: 'Raithu Bazar' },
  offers: p.variants.map((v) => ({
    '@type': 'Offer', name: `${p.name}, ${v.pack_size}`, sku: v.sku, price: v.price, priceCurrency: 'INR',
    availability: `https://schema.org/${v.in_stock && !p.is_in_field ? 'InStock' : 'OutOfStock'}`,
    url: absolute(`/products/${p.slug}`),
  })),
  ...(p.rating.count
    ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating.average, reviewCount: p.rating.count } }
    : {}),
});

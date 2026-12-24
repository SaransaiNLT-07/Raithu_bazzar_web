/** Turns a page's SEO description into <head> tags, for both the build and the browser. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

export const absolute = (path) => (path.startsWith('http') ? path : SITE_URL + path);

export function headTags(seo) {
  if (!seo) return [];
  const { title, description, keywords, path, image = '/images/og-image.jpg', type = 'website', noindex, jsonLd = [] } = seo;
  const meta = (attrs) => ({ tag: 'meta', attrs });
  const tags = [{ tag: 'title', text: title }];
  if (description) tags.push(meta({ name: 'description', content: description }));
  if (keywords) tags.push(meta({ name: 'keywords', content: keywords.join(', ') }));
  if (noindex) return [...tags, meta({ name: 'robots', content: 'noindex' })];

  tags.push(
    meta({ property: 'og:site_name', content: 'Raithu Bazar' }),
    meta({ property: 'og:locale', content: 'en_IN' }),
    meta({ property: 'og:type', content: type }),
    meta({ property: 'og:title', content: title }),
    meta({ property: 'og:description', content: description }),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
  );
  // These need the site's real address; a wrong one would point search engines elsewhere.
  if (SITE_URL) {
    tags.push(
      { tag: 'link', attrs: { rel: 'canonical', href: absolute(path) } },
      meta({ property: 'og:url', content: absolute(path) }),
      meta({ property: 'og:image', content: absolute(image) }),
    );
  }
  for (const data of jsonLd) {
    tags.push({
      tag: 'script', attrs: { type: 'application/ld+json' },
      text: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
    });
  }
  return tags;
}

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headToHtml(seo) {
  return headTags(seo).map(({ tag, attrs = {}, text }) => {
    const a = Object.entries(attrs).map(([k, v]) => ` ${k}="${escape(v)}"`).join('');
    if (tag === 'meta' || tag === 'link') return `<${tag}${a} data-seo>`;
    return `<${tag}${a} data-seo>${tag === 'script' ? text : escape(text)}</${tag}>`;
  }).join('\n    ');
}

export function applyHead(seo) {
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  for (const { tag, attrs = {}, text } of headTags(seo)) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.setAttribute('data-seo', '');
    if (text) el.textContent = text;
    document.head.append(el);
  }
}

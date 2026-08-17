import { useEffect } from 'react';

/**
 * Client-side SEO helper for public pages (vanilla JS — no extra dependencies).
 * Updates document title, meta tags, and canonical URL on route change.
 */

const SITE_NAME = 'Rathna Fence';
const SITE_URL = typeof window !== 'undefined' ? window.location.origin : 'https://www.rathnafence.com';
const DEFAULT_IMAGE = '/fence_hero.png';
const DEFAULT_DESCRIPTION =
  'Rathna Fence — premium fencing solutions in Kuttalam & South India. Chain-link, ornamental iron, wooden, electric fencing & automated gates. Call +91 98423 82776.';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function removeJsonLd(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

/**
 * @param {Object} options
 * @param {string} options.title - Page title (without site name suffix)
 * @param {string} [options.description]
 * @param {string} [options.path] - e.g. '/home'
 * @param {string} [options.image]
 * @param {string} [options.type] - Open Graph type
 * @param {Object} [options.jsonLd] - Structured data object
 * @param {string} [options.jsonLdId] - Script element id for JSON-LD
 */
export function updatePageSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  jsonLd = null,
  jsonLdId = 'page-jsonld',
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Premium Fencing Solutions in South India`;
  const canonical = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  document.title = fullTitle;

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', 'index, follow');
  upsertMeta('name', 'author', SITE_NAME);

  upsertMeta('property', 'og:title', fullTitle);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:image', imageUrl);
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:locale', 'en_IN');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', fullTitle);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', imageUrl);

  upsertLink('canonical', canonical);

  if (jsonLd) {
    upsertJsonLd(jsonLdId, jsonLd);
  } else {
    removeJsonLd(jsonLdId);
  }
}

export const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Rathna Fence',
  description: DEFAULT_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/fence_hero.png`,
  image: `${SITE_URL}/fence_hero.png`,
  telephone: '+91-98423-82776',
  email: 'kingkesav@yahoo.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '20/20 Chettiyar Kovil North Street',
    addressLocality: 'Kuttalam',
    postalCode: '609801',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 11.1071,
    longitude: 79.5663,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '22:00',
    },
  ],
  priceRange: '₹₹',
  areaServed: {
    '@type': 'State',
    name: 'Tamil Nadu',
  },
  sameAs: [],
};

export function usePageSEO(options) {
  const { title, description, path, image, type, jsonLd, jsonLdId } = options;
  useEffect(() => {
    updatePageSEO({ title, description, path, image, type, jsonLd, jsonLdId });
    return () => {
      removeJsonLd(jsonLdId || 'page-jsonld');
    };
  }, [title, description, path, image, type, jsonLd, jsonLdId]);
}

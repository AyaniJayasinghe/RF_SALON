import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../config/site';
import { RouteDefinition, absoluteUrl } from './routes';
import { buildStructuredData } from './structuredData';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

/** Head tags for one route, injected at build time and kept in sync in the browser. */
export const buildHeadHtml = (route: RouteDefinition): string => {
  const url = absoluteUrl(route.path);
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="author" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`,
    `<meta property="og:locale" content="en_LK" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`,
    `<meta name="geo.region" content="LK-11" />`,
    `<meta name="geo.placename" content="Colombo" />`,
    `<script type="application/ld+json" id="seo-jsonld">${serializeJsonLd(
      buildStructuredData(route),
    )}</script>`,
  ].join('\n    ');
};

export const SITE_ORIGIN = SITE_URL;

import { locationsData } from '../data/locationsData';
import { servicesData } from '../data/servicesData';
import { BrandPartner } from '../data/brandsData';
import { brandsData } from '../data/brandsData';
import {
  BRAND_DESCRIPTION,
  HEAD_OFFICE,
  LOGO_URL,
  SITE_LANGUAGE,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  toE164,
} from '../config/site';
import { RouteDefinition, absoluteUrl } from './routes';

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLd = Record<string, unknown>;

const DAY_NAMES: Record<string, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
};
const WEEK_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const to24Hour = (hour: string, minute: string, meridiem: string): string => {
  let value = Number(hour) % 12;
  if (meridiem.toUpperCase() === 'PM') value += 12;
  return `${String(value).padStart(2, '0')}:${minute}`;
};

/**
 * Converts the branch hour strings in locationsData ("Tue - Sun: 9:00 AM – 6:30 PM")
 * into schema.org openingHoursSpecification entries. Anything unparseable is
 * omitted rather than guessed.
 */
const parseOpeningHours = (hours: string): JsonLd[] => {
  const time = hours.match(
    /(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–—-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i,
  );
  if (!time) return [];

  const days: string[] = [];
  const range = hours.match(/^(mon|tue|wed|thu|fri|sat|sun)\s*[–—-]\s*(mon|tue|wed|thu|fri|sat|sun)/i);
  if (range) {
    const start = WEEK_ORDER.indexOf(DAY_NAMES[range[1].toLowerCase()]);
    const end = WEEK_ORDER.indexOf(DAY_NAMES[range[2].toLowerCase()]);
    if (start !== -1 && end !== -1) {
      for (let i = start; ; i = (i + 1) % 7) {
        days.push(WEEK_ORDER[i]);
        if (i === end) break;
      }
    }
  } else {
    const day = hours.match(/^(mon|tue|wed|thu|fri|sat|sun)/i);
    if (day) days.push(DAY_NAMES[day[1].toLowerCase()]);
  }
  if (!days.length) return [];

  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: days,
      opens: to24Hour(time[1], time[2], time[3]),
      closes: to24Hour(time[4], time[5], time[6]),
    },
  ];
};

const absoluteImage = (image: string): string =>
  image.startsWith('http') ? image : `${SITE_URL}${image}`;

export const buildOrganization = (): JsonLd => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  alternateName: 'Ramani Fernando',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  image: LOGO_URL,
  description: BRAND_DESCRIPTION,
  foundingDate: '1976',
  founder: {
    '@type': 'Person',
    name: 'Ramani Fernando',
    jobTitle: 'Founder',
  },
  email: HEAD_OFFICE.email,
  telephone: HEAD_OFFICE.telephone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: HEAD_OFFICE.streetAddress,
    addressLocality: HEAD_OFFICE.addressLocality,
    addressRegion: HEAD_OFFICE.addressRegion,
    addressCountry: HEAD_OFFICE.addressCountry,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Sri Lanka',
  },
  sameAs: SOCIAL_PROFILES,
});

export const buildWebsite = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: 'RF Salons',
  description: BRAND_DESCRIPTION,
  inLanguage: SITE_LANGUAGE,
  publisher: { '@id': ORG_ID },
});

/** One BeautySalon per branch, using only the details held in locationsData. */
export const buildBranchNodes = (): JsonLd[] =>
  locationsData.map((location) => {
    const node: JsonLd = {
      '@type': 'BeautySalon',
      '@id': `${SITE_URL}/locations/#${location.id}`,
      name: location.name,
      url: `${SITE_URL}/locations/`,
      image: absoluteImage(location.image),
      telephone: toE164(location.phone[0]),
      email: location.email,
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: location.address,
        addressLocality: location.city,
        addressCountry: 'LK',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: location.coordinates.lat,
        longitude: location.coordinates.lng,
      },
      hasMap: location.googleMapsUrl,
      parentOrganization: { '@id': ORG_ID },
      areaServed: {
        '@type': 'Country',
        name: 'Sri Lanka',
      },
      knowsAbout: location.features,
    };

    const openingHours = parseOpeningHours(location.hours);
    if (openingHours.length) node.openingHoursSpecification = openingHours;
    return node;
  });

const SERVICE_CATEGORIES: Record<string, string[]> = {
  services: ['hair', 'skin', 'nails', 'waxing', 'body', 'makeup'],
  hair: ['hair'],
  beauty: ['skin', 'waxing', 'body'],
  nails: ['nails'],
  dressing: ['makeup'],
};

const buildServiceNodes = (route: RouteDefinition): JsonLd[] => {
  const categoryIds = SERVICE_CATEGORIES[route.page];
  if (!categoryIds) return [];

  const url = absoluteUrl(route.path);
  const nodes: JsonLd[] = [];

  categoryIds.forEach((categoryId) => {
    const category = servicesData.find((entry) => entry.id === categoryId);
    if (!category) return;

    category.items
      .filter((item) => item.popular)
      .slice(0, 4)
      .forEach((item) => {
        nodes.push({
          '@type': 'Service',
          '@id': `${url}#service-${item.id}`,
          name: item.name,
          description: item.description,
          serviceType: category.title,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'Country', name: 'Sri Lanka' },
          url,
        });
      });
  });

  return nodes;
};

const buildOfferCatalog = (partners: BrandPartner[]): JsonLd => ({
  '@type': 'OfferCatalog',
  name: 'Salon services',
  itemListElement: servicesData.map((category) => ({
    '@type': 'OfferCatalog',
    name: category.title,
    description: category.description,
    itemListElement: category.items.slice(0, 6).map((item) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        description: item.description,
      },
    })),
  })),
  ...(partners.length
    ? {
        isRelatedTo: partners.map((partner) => ({
          '@type': 'Brand',
          name: partner.name,
          description: `${partner.category} from ${partner.origin}`,
        })),
      }
    : {}),
});

export const buildBreadcrumbs = (route: RouteDefinition): JsonLd => ({
  '@type': 'BreadcrumbList',
  '@id': `${absoluteUrl(route.path)}#breadcrumb`,
  itemListElement:
    route.page === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: route.label,
            item: absoluteUrl(route.path),
          },
        ],
});

const buildWebPage = (route: RouteDefinition): JsonLd => ({
  '@type': 'WebPage',
  '@id': `${absoluteUrl(route.path)}#webpage`,
  url: absoluteUrl(route.path),
  name: route.title,
  description: route.description,
  inLanguage: SITE_LANGUAGE,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': ORG_ID },
  breadcrumb: { '@id': `${absoluteUrl(route.path)}#breadcrumb` },
});

/**
 * The full schema.org graph for one route. Every branch is described once in
 * the Organisation graph so AI answer engines can resolve locations, phones
 * and opening hours without scraping.
 */
export const buildStructuredData = (route: RouteDefinition): JsonLd => {
  const graph: JsonLd[] = [buildOrganization(), buildWebsite(), buildWebPage(route), buildBreadcrumbs(route)];

  if (route.page === 'home') {
    graph.push(...buildBranchNodes());
    graph.push(buildOfferCatalog(brandsData));
  }

  if (route.page === 'locations' || route.page === 'contact') {
    graph.push(...buildBranchNodes());
  }

  graph.push(...buildServiceNodes(route));

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
};

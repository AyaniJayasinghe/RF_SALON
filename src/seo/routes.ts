import { SITE_URL } from '../config/site';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'hair'
  | 'beauty'
  | 'nails'
  | 'dressing'
  | 'gallery'
  | 'locations'
  | 'offers'
  | 'contact'
  | 'booking';

export interface RouteDefinition {
  page: PageId;
  /** Canonical pathname. Directory-style so it works on any static host. */
  path: string;
  /** Short label for breadcrumbs and sitemap grouping. */
  label: string;
  title: string;
  description: string;
  priority: string;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
}

export const SITEMAP_LAST_MODIFIED = '2026-12-01';

export const ROUTES: RouteDefinition[] = [
  {
    page: 'home',
    path: '/',
    label: 'Home',
    title: 'Ramani Fernando Salons | Hair & Beauty Salons in Sri Lanka',
    description:
      "Sri Lanka's largest hair and beauty salon chain since 1976. Expert haircuts, colour, keratin, Sothys facials, nails and bridal dressing across 10 branches.",
    priority: '1.0',
    changeFrequency: 'weekly',
  },
  {
    page: 'about',
    path: '/about/',
    label: 'Our Story',
    title: 'Our Story Since 1976 | Ramani Fernando Salons, Sri Lanka',
    description:
      'The story of Ramani Fernando Salons: founded in 1976, trained in Sri Lanka and London, grown into a 10-branch salon network.',
    priority: '0.8',
    changeFrequency: 'monthly',
  },
  {
    page: 'services',
    path: '/services/',
    label: 'Services',
    title: 'Salon Services in Sri Lanka | Ramani Fernando Salons',
    description:
      'Explore hair, skin, nail, waxing, spa and bridal services at Ramani Fernando Salons, including Keune colour and Sothys Paris facials.',
    priority: '0.9',
    changeFrequency: 'monthly',
  },
  {
    page: 'hair',
    path: '/hair/',
    label: 'Hair Studio',
    title: 'Hair Salon in Colombo | Cuts, Colour & Keratin Treatments',
    description:
      'Professional hair styling in Sri Lanka: precision cuts, Keune and OWAY colour, highlights, keratin smoothing, Bond Fusion and scalp therapies.',
    priority: '0.9',
    changeFrequency: 'monthly',
  },
  {
    page: 'beauty',
    path: '/beauty/',
    label: 'Skin & Glow',
    title: 'Facials & Skin Treatments in Colombo | Sothys Paris',
    description:
      'Luxury facials and advanced skincare in Colombo: Sothys Paris treatments, hydrating and brightening facials, peels, dermaplaning and brow artistry.',
    priority: '0.9',
    changeFrequency: 'monthly',
  },
  {
    page: 'nails',
    path: '/nails/',
    label: 'Nail Bar',
    title: 'Nail Salon in Colombo | Manicures, Pedicures & Gel Nails',
    description:
      'Manicures, spa pedicures, Gelish colour and hand and foot rituals at the Ramani Fernando Nail Bar, delivered with salon hygiene standards across Sri Lanka.',
    priority: '0.8',
    changeFrequency: 'monthly',
  },
  {
    page: 'dressing',
    path: '/dressing/',
    label: 'Bridal & Dressing',
    title: 'Bridal Hair & Makeup Sri Lanka | Ramani Fernando Bridal',
    description:
      'Bridal hair, make-up and dressing in Sri Lanka: Kandyan Osariya and Indian saree draping, event make-up and family grooming.',
    priority: '0.9',
    changeFrequency: 'monthly',
  },
  {
    page: 'gallery',
    path: '/gallery/',
    label: 'Gallery',
    title: 'Gallery | Hair, Bridal & Salon Work by Ramani Fernando',
    description:
      'A look at the hair, bridal and beauty work created by the Ramani Fernando Salons team, including runway looks from Colombo Fashion Week.',
    priority: '0.6',
    changeFrequency: 'monthly',
  },
  {
    page: 'locations',
    path: '/locations/',
    label: 'Salon Locations',
    title: 'Salon Locations in Sri Lanka | 10 Ramani Fernando Branches',
    description:
      'Find a Ramani Fernando salon in Colombo, Mount Lavinia, Kohuwala, Battaramulla or Kandy — 10 branches across Sri Lanka.',
    priority: '0.9',
    changeFrequency: 'monthly',
  },
  {
    page: 'offers',
    path: '/offers/',
    label: 'Offers',
    title: 'Salon Offers & Packages | Ramani Fernando Salons',
    description:
      'Current salon offers and beauty packages from Ramani Fernando Salons, including hair, facial, nail and spa combinations available at participating branches.',
    priority: '0.6',
    changeFrequency: 'weekly',
  },
  {
    page: 'contact',
    path: '/contact/',
    label: 'Contact',
    title: 'Contact Ramani Fernando Salons | Colombo Head Office',
    description:
      'Contact Ramani Fernando Salons: head office in Colombo 03, direct telephone numbers for all 10 branches, email addresses and online appointment booking.',
    priority: '0.7',
    changeFrequency: 'yearly',
  },
  {
    page: 'booking',
    path: '/booking/',
    label: 'Book an Appointment',
    title: 'Book an Appointment | Ramani Fernando Salons Sri Lanka',
    description:
      'Book a hair, skin, nail or bridal appointment at Ramani Fernando Salons and choose your branch, service and preferred stylist.',
    priority: '0.7',
    changeFrequency: 'yearly',
  },
];

const normalize = (pathname: string): string => {
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  return `/${withoutQuery.replace(/^\/+|\/+$/g, '')}`;
};

export const routeForPage = (page: string): RouteDefinition =>
  ROUTES.find((route) => route.page === page) ?? ROUTES[0];

export const pathForPage = (page: string): string => routeForPage(page).path;

export const pageFromPath = (pathname: string): PageId => {
  const normalized = normalize(pathname);
  const match = ROUTES.find((route) => normalize(route.path) === normalized);
  return match ? match.page : 'home';
};

export const absoluteUrl = (path: string): string =>
  path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

/**
 * Single source of truth for the public site identity used by SEO metadata,
 * structured data, robots.txt and sitemap.xml.
 */
export const SITE_URL = 'https://ramanifernando.com';
export const SITE_NAME = 'Ramani Fernando Salons';
export const SITE_LANGUAGE = 'en-LK';

export const SOCIAL_PROFILES = [
  'https://www.instagram.com/ramanifernando.salons/',
  'https://www.facebook.com/loveramanifernando/',
  'https://www.tiktok.com/@ramanifernandosalons',
  'https://www.youtube.com/@ramanifernandosalons',
];

export const LOGO_URL = `${SITE_URL}/favicon-512.png`;
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80';

/** Head office, as published on the Contact page and in the footer. */
export const HEAD_OFFICE = {
  streetAddress: "70-1/14H, 1st Floor, Lucky Plaza, St. Anthony's Mawatha",
  addressLocality: 'Colombo 03',
  addressRegion: 'Western Province',
  addressCountry: 'LK',
  telephone: '+94112576065',
  email: 'info@ramanifernandosalons.com',
};

export const BRAND_DESCRIPTION =
  'Ramani Fernando Salons is a Sri Lankan hair and beauty salon group founded in 1976 by Ramani Fernando, offering hair styling and colour, skin and facial treatments, nail care, wellness spa rituals and bridal hair and make-up across 10 branches.';

/** Converts a locally formatted Sri Lankan number ("011 258 2176") to E.164. */
export const toE164 = (phone: string): string => {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.startsWith('0') ? `+94${digits.slice(1)}` : `+${digits}`;
};

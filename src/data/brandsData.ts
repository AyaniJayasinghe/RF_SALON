export interface BrandPartner {
  id: string;
  name: string;
  category: string;
  origin: string;
  logo: string;
}

export const brandsData: BrandPartner[] = [
  {
    id: 'jeval',
    name: 'Jeval Italy',
    category: 'Botanical Haircare',
    origin: 'Italy',
    logo: '/images/brands/jeval.png',
  },
  {
    id: 'keune',
    name: 'Keune Haircosmetics',
    category: 'Hair Colour & Treatments',
    origin: 'The Netherlands',
    logo: '/images/brands/keune.png',
  },
  {
    id: 'sothys',
    name: 'Sothys Paris',
    category: 'Dermatological Skincare',
    origin: 'Paris, France',
    logo: '/images/brands/sothys.png',
  },
];

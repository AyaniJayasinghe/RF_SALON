export type CategoryId = 'hair' | 'skin' | 'body' | 'nails' | 'makeup' | 'waxing';

export interface ServiceItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  duration?: string;
  price?: string;
  popular?: boolean;
  features?: string[];
  subCategory?: string;
}

export interface ServiceCategory {
  id: CategoryId;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  items: ServiceItem[];
}

export interface SalonLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string[];
  email: string;
  hours: string;
  googleMapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  features: string[];
  image: string;
  isFlagship?: boolean;
  category?: 'salon' | 'total-care' | 'academy' | 'office';
}

export interface OfferItem {
  id: string;
  title: string;
  tag: string;
  category: string;
  description: string;
  price?: string;
  originalPrice?: string;
  validity: string;
  includes: string[];
  image: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  location: string;
  branchId?: string;
  service: string;
  comment: string;
  rating: number;
  date: string;
  avatar?: string;
  googleReviewUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'makeup' | 'nails' | 'beauty' | 'salon' | 'events';
  image: string;
  description?: string;
  tags?: string[];
}

export interface AppointmentFormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  preferredSalon: string;
  serviceCategory: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  numberOfPeople: number;
  stylistPreference?: string;
  additionalNotes?: string;
}

export interface BookingConfirmation {
  referenceNumber: string;
  createdAt: string;
  status: 'PENDING_CONFIRMATION' | 'CONFIRMED';
  details: AppointmentFormData;
}

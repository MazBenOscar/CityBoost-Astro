// Theme Configuration Types

export interface ColorPalette {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  category: string;
  description: string;
  version: string;
  author: string;
  colors: {
    primary: ColorPalette;
    secondary: ColorPalette;
    accent: ColorPalette;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    accentFont: string;
  };
  components: {
    hero: string;
    services: string;
    about: string;
    testimonials: string;
    gallery: string;
    contact: string;
    blog: string;
  };
  settings: {
    [key: string]: any;
  };
  layout: {
    header: {
      style: string;
      showSocialLinks: boolean;
      showBookingButton?: boolean;
    };
    footer: {
      style: string;
      showHours: boolean;
      showLocation: boolean;
      showSocialLinks: boolean;
    };
  };
  seo: {
    keywords: string[];
    schema: string;
    localBusiness: boolean;
  };
  dependencies: string[];
  integrations: {
    [key: string]: {
      supported: string[];
      default: string;
    };
  };
}

export interface BeautyService {
  id: string;
  name: string;
  category: 'hair' | 'makeup' | 'skincare' | 'nails' | 'lashes' | 'brows';
  description: string;
  duration: number; // in minutes
  price?: {
    min: number;
    max?: number;
    currency: string;
  };
  features: string[];
  beforeAfterImages?: {
    before: string;
    after: string;
    alt: string;
  }[];
  isPopular?: boolean;
  isBridal?: boolean;
}

export interface BeautyArtist {
  id: string;
  name: string;
  role: string; // e.g., "Senior Hair Stylist", "Makeup Artist"
  bio: string;
  specialties: string[];
  experience: number; // years
  certifications?: string[];
  image: string;
  portfolio?: string[];
  socialMedia?: {
    instagram?: string;
    facebook?: string;
    portfolio?: string;
  };
  availability?: string[];
  rating?: number;
  reviewCount?: number;
}

export interface BeautyTestimonial {
  id: string;
  clientName: string;
  service: string;
  rating: number;
  review: string;
  date: string;
  image?: string;
  beforeAfter?: {
    before: string;
    after: string;
  };
  featured?: boolean;
}
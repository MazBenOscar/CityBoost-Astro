import type { ThemeConfig } from '../theme-types';

export const beautyThemeConfig: ThemeConfig = {
  id: 'beauty-salon',
  name: 'Hair & Makeup Salon',
  category: 'Beauty Industry',
  description: 'Elegant theme designed for hair salons, makeup artists, and beauty professionals',
  version: '1.0.0',
  author: 'CityBoost Themes',
  
  // Theme styling configuration
  colors: {
    primary: {
      50: '#fdf2f8',
      100: '#fce7f3', 
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
      950: '#500724'
    },
    secondary: {
      50: '#fef7ee',
      100: '#fdedd6',
      200: '#fad7ac',
      300: '#f6bb78',
      400: '#f19542',
      500: '#ed771e',
      600: '#de5f14',
      700: '#b84713',
      800: '#933a17',
      900: '#773015',
      950: '#401708'
    },
    accent: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
      950: '#020617'
    }
  },

  // Typography configuration
  typography: {
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
    accentFont: 'Dancing Script'
  },

  // Component overrides
  components: {
    hero: 'SalonHero',
    services: 'ServiceMenu',
    about: 'TeamGallery',
    testimonials: 'TestimonialsCarousel',
    gallery: 'BeforeAfterGallery',
    contact: 'BookingWidget',
    blog: 'BeautyBlog'
  },

  // Theme-specific settings
  settings: {
    showBookingWidget: true,
    enableGalleryFilter: true,
    showPricing: true,
    enableOnlineBooking: true,
    socialMediaIntegration: ['instagram', 'facebook', 'pinterest'],
    defaultServices: [
      'Hair Styling',
      'Hair Coloring', 
      'Makeup Application',
      'Bridal Services',
      'Hair Extensions',
      'Skincare'
    ]
  },

  // Layout configuration
  layout: {
    header: {
      style: 'elegant',
      showSocialLinks: true,
      showBookingButton: true
    },
    footer: {
      style: 'minimal',
      showHours: true,
      showLocation: true,
      showSocialLinks: true
    }
  },

  // SEO defaults for beauty industry
  seo: {
    keywords: [
      'hair salon',
      'makeup artist', 
      'beauty services',
      'hair styling',
      'bridal makeup',
      'hair color',
      'beauty salon'
    ],
    schema: 'BeautySalon',
    localBusiness: true
  },

  // Required dependencies
  dependencies: [
    '@tailwindcss/forms',
    '@tailwindcss/typography'
  ],

  // Optional integrations
  integrations: {
    booking: {
      supported: ['calendly', 'acuity', 'booksy'],
      default: 'calendly'
    },
    gallery: {
      supported: ['instagram', 'cloudinary', 'local'],
      default: 'local'
    },
    reviews: {
      supported: ['google', 'yelp', 'facebook'],
      default: 'google'
    }
  }
};

export default beautyThemeConfig;
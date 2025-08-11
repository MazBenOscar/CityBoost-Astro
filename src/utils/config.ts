// CityBoost-Astro Site Configuration
import type { SiteConfig } from './types';

// Core site configuration
export const SITE = {
  name: 'CityBoost Local SEO',
  description: 'Professional local SEO website boilerplate with AI-powered content generation.',
  url: process.env.NODE_ENV === 'production' 
    ? 'https://cityboost-astro.pages.dev'
    : 'http://localhost:4321',
  defaultImage: '/images/og-default.jpg',
  locale: 'en-US',
  twitterHandle: '@cityboost',
  author: 'CityBoost Team'
} as const;

// Navigation configuration
export const NAVIGATION = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Locations', href: '/locations' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ],
  footer: {
    services: [
      { name: 'Local SEO', href: '/services/local-seo' },
      { name: 'Google My Business', href: '/services/google-my-business' },
      { name: 'Content Marketing', href: '/services/content-marketing' },
      { name: 'Review Management', href: '/services/review-management' }
    ],
    locations: [
      { name: 'New York', href: '/locations/new-york' },
      { name: 'Los Angeles', href: '/locations/los-angeles' },
      { name: 'Chicago', href: '/locations/chicago' },
      { name: 'Houston', href: '/locations/houston' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/legal/privacy' },
      { name: 'Terms of Service', href: '/legal/terms' },
      { name: 'Cookie Policy', href: '/legal/cookies' }
    ]
  }
} as const;

// Business themes with comprehensive styling
export const THEMES = {
  'professional-blue': {
    name: 'Professional Blue',
    primary: 'professional',
    description: 'Clean, trustworthy blue theme for professional services',
    colors: {
      primary: '#2563eb',
      secondary: '#1e40af',
      accent: '#3b82f6',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#1e293b'
    }
  },
  'local-green': {
    name: 'Local Green',
    primary: 'local',
    description: 'Fresh green theme for local businesses and eco-friendly services',
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      background: '#f0fdf4',
      surface: '#ffffff',
      text: '#1f2937'
    }
  },
  'modern-dark': {
    name: 'Modern Dark',
    primary: 'modern',
    description: 'Sleek dark theme for tech and modern businesses',
    colors: {
      primary: '#6366f1',
      secondary: '#4f46e5',
      accent: '#8b5cf6',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9'
    }
  },
  'warm-orange': {
    name: 'Warm Orange',
    primary: 'warm',
    description: 'Energetic orange theme for creative and hospitality businesses',
    colors: {
      primary: '#f59e0b',
      secondary: '#d97706',
      accent: '#fbbf24',
      background: '#fffbeb',
      surface: '#ffffff',
      text: '#1f2937'
    }
  }
} as const;

// Default business configuration
export const DEFAULT_BUSINESS = {
  name: 'Local Business Name',
  businessType: 'Professional Services',
  description: 'We provide exceptional services to help your business grow and succeed.',
  primaryLocation: 'Your City, State',
  phone: '(555) 123-4567',
  email: 'info@yourbusiness.com',
  websiteUrl: 'https://yourbusiness.com',
  theme: 'professional-blue',
  address: '123 Business St, Your City, State 12345',
  hours: {
    monday: '9:00 AM - 5:00 PM',
    tuesday: '9:00 AM - 5:00 PM',
    wednesday: '9:00 AM - 5:00 PM',
    thursday: '9:00 AM - 5:00 PM',
    friday: '9:00 AM - 5:00 PM',
    saturday: 'Closed',
    sunday: 'Closed'
  }
} as const;

// SEO defaults
export const SEO_DEFAULTS = {
  titleTemplate: '%s | CityBoost Local SEO',
  defaultTitle: 'CityBoost - Local SEO Website Boilerplate',
  description: 'Production-ready Astro boilerplate for local SEO websites with AI-powered content generation.',
  keywords: ['local SEO', 'astro', 'website template', 'AI content', 'local business'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'CityBoost'
  },
  twitter: {
    cardType: 'summary_large_image'
  }
} as const;

// AI Pipeline Configuration
export const AI_CONFIG = {
  endpoints: {
    blogPlanning: 'https://yankeiuuuptsabjvxvmo.supabase.co/functions/v1/blog-planner',
    contentResearch: 'https://yankeiuuuptsabjvxvmo.supabase.co/functions/v1/content-researcher',
    contentDrafting: 'https://yankeiuuuptsabjvxvmo.supabase.co/functions/v1/content-drafter',
    imageGeneration: 'https://yankeiuuuptsabjvxvmo.supabase.co/functions/v1/image-generator',
    contentOptimization: 'https://yankeiuuuptsabjvxvmo.supabase.co/functions/v1/content-optimizer'
  },
  defaultParams: {
    wordCount: 1500,
    tone: 'professional',
    includeImages: true,
    includeSchemaMarkup: true
  }
} as const;

// Blog configuration
export const BLOG_CONFIG = {
  postsPerPage: 12,
  featuredPostsCount: 3,
  relatedPostsCount: 4,
  showReadingTime: true,
  showAuthor: true,
  showDate: true,
  showExcerpt: true,
  enableComments: false,
  enableSocialSharing: true
} as const;

// Content Silo Templates
export const CONTENT_SILOS = {
  'local-seo': {
    name: 'Local SEO',
    slug: 'local-seo',
    description: 'Complete guide to local search engine optimization',
    topics: [
      'Google My Business Optimization',
      'Local Keyword Research',
      'Citation Building',
      'Review Management',
      'Local Link Building',
      'NAP Consistency',
      'Local Schema Markup',
      'Google Maps Optimization'
    ]
  },
  'content-marketing': {
    name: 'Content Marketing',
    slug: 'content-marketing',
    description: 'Strategic content creation and marketing techniques',
    topics: [
      'Content Strategy Planning',
      'Blog Content Optimization',
      'Video Content Marketing',
      'Social Media Content',
      'Email Marketing Content',
      'Content Distribution',
      'Content Performance Tracking',
      'Repurposing Content'
    ]
  },
  'digital-marketing': {
    name: 'Digital Marketing',
    slug: 'digital-marketing', 
    description: 'Comprehensive digital marketing strategies and tactics',
    topics: [
      'PPC Advertising',
      'Social Media Marketing',
      'Email Marketing',
      'Conversion Optimization',
      'Marketing Analytics',
      'Marketing Automation',
      'Influencer Marketing',
      'Mobile Marketing'
    ]
  }
} as const;

// Helper functions
export function generatePageTitle(title?: string): string {
  if (!title) return SEO_DEFAULTS.defaultTitle;
  return SEO_DEFAULTS.titleTemplate.replace('%s', title);
}

export function generateMetaDescription(description?: string): string {
  return description || SEO_DEFAULTS.description;
}

export function generateCanonicalUrl(path: string): string {
  return `${SITE.url}${path}`;
}

export function getThemeColors(themeName: keyof typeof THEMES = 'professional-blue') {
  const theme = THEMES[themeName];
  return {
    '--color-primary': theme.colors.primary,
    '--color-secondary': theme.colors.secondary,
    '--color-accent': theme.colors.accent,
    '--color-background': theme.colors.background,
    '--color-surface': theme.colors.surface,
    '--color-text': theme.colors.text
  };
}

// Schema.org markup generators
export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: DEFAULT_BUSINESS.name,
    description: DEFAULT_BUSINESS.description,
    url: SITE.url,
    telephone: DEFAULT_BUSINESS.phone,
    email: DEFAULT_BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: DEFAULT_BUSINESS.address?.split(',')[0],
      addressLocality: DEFAULT_BUSINESS.primaryLocation.split(',')[0],
      addressRegion: DEFAULT_BUSINESS.primaryLocation.split(',')[1]?.trim()
    },
    openingHours: Object.entries(DEFAULT_BUSINESS.hours).map(
      ([day, hours]) => `${day.charAt(0).toUpperCase() + day.slice(1)} ${hours}`
    )
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    publisher: {
      '@type': 'Organization',
      name: DEFAULT_BUSINESS.name
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/blog?search={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

// Content helpers
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}
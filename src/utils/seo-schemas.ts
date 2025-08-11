// Enhanced SEO Schema.org utilities for CityBoost
import { SITE, DEFAULT_BUSINESS } from './config';

// Enhanced business configuration for comprehensive SEO
export const ENHANCED_BUSINESS = {
  ...DEFAULT_BUSINESS,
  address: {
    full: '123 Business St, Your City, State 12345',
    streetAddress: '123 Business St',
    addressLocality: 'Your City',
    addressRegion: 'State',
    postalCode: '12345',
    addressCountry: 'US'
  },
  geo: {
    latitude: 40.7128,
    longitude: -74.0060
  },
  hours: {
    monday: { opens: '09:00', closes: '17:00', closed: false },
    tuesday: { opens: '09:00', closes: '17:00', closed: false },
    wednesday: { opens: '09:00', closes: '17:00', closed: false },
    thursday: { opens: '09:00', closes: '17:00', closed: false },
    friday: { opens: '09:00', closes: '17:00', closed: false },
    saturday: { opens: '', closes: '', closed: true },
    sunday: { opens: '', closes: '', closed: true }
  },
  social: {
    facebook: 'https://facebook.com/yourbusiness',
    twitter: 'https://twitter.com/yourbusiness',
    instagram: 'https://instagram.com/yourbusiness',
    linkedin: 'https://linkedin.com/company/yourbusiness',
    youtube: 'https://youtube.com/@yourbusiness'
  },
  services: [
    'Local SEO Optimization',
    'Google My Business Management',
    'Content Marketing',
    'Review Management',
    'Local Citation Building'
  ],
  serviceArea: {
    radius: 25,
    unit: 'miles',
    cities: ['Your City', 'Nearby City 1', 'Nearby City 2']
  },
  priceRange: '$$',
  founder: 'Business Owner Name',
  yearEstablished: 2020,
  languages: ['English'],
  paymentAccepted: ['Cash', 'Credit Card', 'Check', 'PayPal'],
  logo: '/images/logo.png',
  image: '/images/business-photo.jpg'
} as const;

// Generate comprehensive Local Business schema
export function generateEnhancedLocalBusinessSchema(overrides: any = {}) {
  const business = { ...ENHANCED_BUSINESS, ...overrides };
  
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.url}#business`,
    name: business.name,
    description: business.description,
    url: SITE.url,
    telephone: business.phone,
    email: business.email,
    logo: business.logo ? `${SITE.url}${business.logo}` : undefined,
    image: business.image ? `${SITE.url}${business.image}` : undefined,
    priceRange: business.priceRange,
    foundingDate: business.yearEstablished?.toString(),
    founder: {
      '@type': 'Person',
      name: business.founder
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.geo.latitude,
      longitude: business.geo.longitude
    },
    openingHoursSpecification: Object.entries(business.hours)
      .filter(([_, hours]) => !hours.closed)
      .map(([day, hours]) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${day.charAt(0).toUpperCase() + day.slice(1)}`,
        opens: hours.opens,
        closes: hours.closes
      })),
    sameAs: Object.values(business.social).filter(Boolean),
    areaServed: business.serviceArea.cities.map(city => ({
      '@type': 'City',
      name: city
    })),
    paymentAccepted: business.paymentAccepted,
    knowsLanguage: business.languages.map(lang => ({
      '@type': 'Language',
      name: lang
    }))
  };
}

// Generate Organization schema
export function generateOrganizationSchema(overrides: any = {}) {
  const business = { ...ENHANCED_BUSINESS, ...overrides };
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}#organization`,
    name: business.name,
    description: business.description,
    url: SITE.url,
    logo: business.logo ? `${SITE.url}${business.logo}` : undefined,
    image: business.image ? `${SITE.url}${business.image}` : undefined,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: business.phone,
      email: business.email,
      contactType: 'Customer Service',
      availableLanguage: business.languages
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry
    },
    sameAs: Object.values(business.social).filter(Boolean),
    foundingDate: business.yearEstablished?.toString()
  };
}

// Generate Service schema
export function generateServiceSchema(service: {
  name: string;
  description: string;
  price?: string;
  url?: string;
  serviceType?: string;
  provider?: any;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: service.provider || {
      '@type': 'LocalBusiness',
      name: ENHANCED_BUSINESS.name,
      url: SITE.url
    },
    serviceType: service.serviceType || service.name,
    url: service.url ? `${SITE.url}${service.url}` : undefined,
    offers: service.price ? {
      '@type': 'Offer',
      price: service.price,
      priceCurrency: 'USD'
    } : undefined,
    areaServed: ENHANCED_BUSINESS.serviceArea.cities.map(city => ({
      '@type': 'City',
      name: city
    }))
  };
}

// Generate FAQ schema
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

// Generate Review schema
export function generateReviewSchema(reviews: Array<{
  author: string;
  rating: number;
  reviewBody: string;
  datePublished?: string;
}>) {
  const aggregateRating = {
    ratingValue: reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length,
    reviewCount: reviews.length,
    bestRating: 5,
    worstRating: 1
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.url}#business`,
    name: ENHANCED_BUSINESS.name,
    aggregateRating: {
      '@type': 'AggregateRating',
      ...aggregateRating
    },
    review: reviews.map(review => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1
      },
      reviewBody: review.reviewBody,
      datePublished: review.datePublished || new Date().toISOString()
    }))
  };
}

// Generate BreadcrumbList schema
export function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: breadcrumb.name,
      item: breadcrumb.url.startsWith('http') ? breadcrumb.url : `${SITE.url}${breadcrumb.url}`
    }))
  };
}

// Generate Article schema for blog posts
export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  content?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: `${SITE.url}${article.url}`,
    image: article.image ? `${SITE.url}${article.image}` : undefined,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Person',
      name: article.author || ENHANCED_BUSINESS.founder
    },
    publisher: {
      '@type': 'Organization',
      name: ENHANCED_BUSINESS.name,
      logo: {
        '@type': 'ImageObject',
        url: ENHANCED_BUSINESS.logo ? `${SITE.url}${ENHANCED_BUSINESS.logo}` : undefined
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE.url}${article.url}`
    },
    articleBody: article.content
  };
}

// Generate WebPage schema
export function generateWebPageSchema(page: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE.url}${page.url}`,
    name: page.title,
    description: page.description,
    url: `${SITE.url}${page.url}`,
    image: page.image ? `${SITE.url}${page.image}` : undefined,
    datePublished: page.datePublished,
    dateModified: page.dateModified,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE.name,
      url: SITE.url
    },
    about: {
      '@type': 'LocalBusiness',
      name: ENHANCED_BUSINESS.name
    },
    publisher: {
      '@type': 'Organization',
      name: ENHANCED_BUSINESS.name,
      url: SITE.url
    }
  };
}

// Generate combined schema for homepage
export function generateHomepageSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      generateEnhancedLocalBusinessSchema(),
      generateOrganizationSchema(),
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}#website`,
        name: SITE.name,
        description: SITE.description,
        url: SITE.url,
        publisher: { '@id': `${SITE.url}#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE.url}/blog?search={search_term_string}`
          },
          'query-input': 'required name=search_term_string'
        }
      }
    ]
  };
}

// Utility function to combine multiple schemas
export function combineSchemas(...schemas: any[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': schemas.filter(Boolean)
  };
}

// Utility to validate schema (basic check)
export function validateSchema(schema: any): boolean {
  try {
    return schema['@context'] && (schema['@type'] || schema['@graph']);
  } catch {
    return false;
  }
}
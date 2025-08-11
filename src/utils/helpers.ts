import type { BlogPost, Service, Location, Business } from './types';

// SEO utilities
export function generateMetaDescription(content: string, maxLength: number = 160): string {
  const cleanContent = content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  return cleanContent.substring(0, maxLength - 3).trim() + '...';
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Schema.org JSON-LD generators
export function generateLocalBusinessSchema(business: Business, location?: Location) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: business.description,
    url: business.websiteUrl,
    telephone: business.phone,
    email: business.email,
    image: business.logoUrl,
    priceRange: '$$',
    address: location ? {
      '@type': 'PostalAddress',
      streetAddress: location.address,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.postalCode,
      addressCountry: 'US'
    } : {
      '@type': 'PostalAddress',
      addressLocality: business.primaryLocation.split(',')[0],
      addressRegion: business.primaryLocation.split(',')[1]?.trim(),
      addressCountry: 'US'
    },
    geo: location ? {
      '@type': 'GeoCoordinates',
      latitude: location.latitude,
      longitude: location.longitude
    } : undefined,
    openingHours: [
      'Mo-Fr 09:00-17:00',
      'Sa 10:00-16:00'
    ],
    sameAs: [
      // Add social media URLs here
    ]
  };
  
  return JSON.stringify(schema);
}

export function generateServiceSchema(service: Service, business: Business) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: business.name,
      url: business.websiteUrl
    },
    areaServed: service.serviceArea,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.name,
      itemListElement: service.features.map((feature, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feature
        },
        position: index + 1
      }))
    }
  };
  
  return JSON.stringify(schema);
}

export function generateArticleSchema(post: BlogPost, business: Business) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: post.featuredImageUrl,
    author: {
      '@type': 'Organization',
      name: business.name,
      url: business.websiteUrl
    },
    publisher: {
      '@type': 'Organization',
      name: business.name,
      url: business.websiteUrl,
      logo: {
        '@type': 'ImageObject',
        url: business.logoUrl
      }
    },
    datePublished: post.publishDate,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${business.websiteUrl}/blog/${post.slug}`
    },
    wordCount: post.wordCount,
    keywords: post.keywords.join(', ')
  };
  
  return JSON.stringify(schema);
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
  
  return JSON.stringify(schema);
}

// Format utilities
export function formatDate(dateString: string, options?: Intl.DateTimeFormatOptions): string {
  const date = new Date(dateString);
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  
  return date.toLocaleDateString('en-US', options || defaultOptions);
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  
  return phone;
}

// URL utilities
export function getAbsoluteUrl(path: string, baseUrl?: string): string {
  const base = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  return new URL(path, base).toString();
}

export function isExternalUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    const currentDomain = typeof window !== 'undefined' ? window.location.hostname : '';
    return urlObj.hostname !== currentDomain;
  } catch {
    return false;
  }
}

// Content utilities
export function extractExcerpt(content: string, maxLength: number = 200): string {
  const cleanContent = content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  const words = cleanContent.split(' ');
  let excerpt = '';
  
  for (const word of words) {
    if ((excerpt + word).length > maxLength - 3) {
      break;
    }
    excerpt += (excerpt ? ' ' : '') + word;
  }
  
  return excerpt + '...';
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}
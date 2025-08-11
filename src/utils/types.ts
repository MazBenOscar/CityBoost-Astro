// Database Types based on Supabase schema
export interface Database {
  public: {
    Tables: {
      content_silos: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description?: string;
          parent_silo_id?: string;
          topics?: any; // JSONB
          level: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          parent_silo_id?: string;
          topics?: any;
          level?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          parent_silo_id?: string;
          topics?: any;
          level?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      blog_topics: {
        Row: {
          id: string;
          title: string;
          slug: string;
          status: 'planned' | 'researching' | 'ready' | 'writing' | 'completed';
          silo_id: string;
          research_data?: any; // JSONB
          ai_prompt?: string;
          priority: number;
          target_keywords?: string[];
          content_outline?: any; // JSONB
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          status?: 'planned' | 'researching' | 'ready' | 'writing' | 'completed';
          silo_id: string;
          research_data?: any;
          ai_prompt?: string;
          priority?: number;
          target_keywords?: string[];
          content_outline?: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          status?: 'planned' | 'researching' | 'ready' | 'writing' | 'completed';
          silo_id?: string;
          research_data?: any;
          ai_prompt?: string;
          priority?: number;
          target_keywords?: string[];
          content_outline?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
      blog_articles: {
        Row: {
          id: string;
          title: string;
          slug: string;
          status: 'draft' | 'review' | 'published' | 'archived';
          topic_id: string;
          silo_id: string;
          content?: string;
          excerpt?: string;
          meta_description?: string;
          featured_image?: string;
          author: string;
          publish_date?: string;
          seo_data?: any; // JSONB
          performance_metrics?: any; // JSONB
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          status?: 'draft' | 'review' | 'published' | 'archived';
          topic_id: string;
          silo_id: string;
          content?: string;
          excerpt?: string;
          meta_description?: string;
          featured_image?: string;
          author?: string;
          publish_date?: string;
          seo_data?: any;
          performance_metrics?: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          status?: 'draft' | 'review' | 'published' | 'archived';
          topic_id?: string;
          silo_id?: string;
          content?: string;
          excerpt?: string;
          meta_description?: string;
          featured_image?: string;
          author?: string;
          publish_date?: string;
          seo_data?: any;
          performance_metrics?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Application Types
export interface ContentSilo {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parent_silo_id?: string;
  topics?: any;
  level: number;
  created_at: string;
  updated_at: string;
  children?: ContentSilo[];
}

export interface BlogTopic {
  id: string;
  title: string;
  slug: string;
  status: 'planned' | 'researching' | 'ready' | 'writing' | 'completed';
  silo_id: string;
  research_data?: any;
  ai_prompt?: string;
  priority: number;
  target_keywords?: string[];
  content_outline?: any;
  created_at: string;
  updated_at: string;
  content_silos?: {
    name: string;
    slug: string;
  };
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  topic_id: string;
  silo_id: string;
  content?: string;
  excerpt?: string;
  meta_description?: string;
  featured_image?: string;
  author: string;
  publish_date?: string;
  seo_data?: any;
  performance_metrics?: any;
  created_at: string;
  updated_at: string;
  content_silos?: {
    name: string;
    slug: string;
  };
  blog_topics?: {
    title: string;
  };
}

// SEO and Schema Types
export interface LocalBusinessSchema {
  '@context': 'https://schema.org';
  '@type': 'LocalBusiness';
  name: string;
  description: string;
  url: string;
  telephone?: string;
  address?: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo?: {
    '@type': 'GeoCoordinates';
    latitude: number;
    longitude: number;
  };
  openingHours?: string[];
  priceRange?: string;
  aggregateRating?: {
    '@type': 'AggregateRating';
    ratingValue: number;
    reviewCount: number;
  };
  sameAs?: string[];
}

export interface ServiceSchema {
  '@context': 'https://schema.org';
  '@type': 'Service';
  name: string;
  description: string;
  provider: {
    '@type': 'LocalBusiness';
    name: string;
  };
  areaServed?: {
    '@type': 'City';
    name: string;
  };
  serviceType?: string;
  url: string;
}

export interface ArticleSchema {
  '@context': 'https://schema.org';
  '@type': 'Article';
  headline: string;
  description: string;
  author: {
    '@type': 'Person' | 'Organization';
    name: string;
  };
  publisher: {
    '@type': 'Organization';
    name: string;
    logo?: {
      '@type': 'ImageObject';
      url: string;
    };
  };
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
  mainEntityOfPage: string;
}

// Configuration Types
export interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  businessName: string;
  businessType: string;
  primaryLocation: {
    city: string;
    state: string;
    country: string;
  };
  contact: {
    phone?: string;
    email?: string;
    address?: string;
  };
  social: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
  };
}

// AI Pipeline Types
export interface ResearchData {
  sources: Array<{
    url: string;
    title: string;
    summary: string;
    relevanceScore: number;
  }>;
  keyInsights: string[];
  competitorAnalysis?: Array<{
    name: string;
    strengths: string[];
    gaps: string[];
  }>;
  searchTrends?: {
    volume: number;
    competition: string;
    trend: 'rising' | 'stable' | 'declining';
  };
}

export interface ContentOutline {
  introduction: string;
  mainSections: Array<{
    heading: string;
    subheadings?: string[];
    keyPoints: string[];
  }>;
  conclusion: string;
  callToAction?: string;
  internalLinks?: Array<{
    anchor: string;
    url: string;
  }>;
}

export interface SEOData {
  targetKeyword: string;
  secondaryKeywords: string[];
  metaDescription: string;
  focusKeyphrase: string;
  readabilityScore?: number;
  seoScore?: number;
  suggestions?: string[];
}
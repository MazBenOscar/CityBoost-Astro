// Service Area Data Structure for Local SEO
export interface ServiceArea {
  id: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  zipCodes: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  radius: number; // in miles
  landmarks: string[];
  neighborhoods: string[];
  description: string;
  travelFee?: number;
  isPrimary: boolean; // main service area vs extended
  population?: number;
  medianIncome?: number;
  demographics?: {
    ageGroups: Record<string, number>;
    interests: string[];
  };
  seoData: {
    title: string;
    metaDescription: string;
    keywords: string[];
    localKeywords: string[];
  };
  businessHours?: Record<string, string>;
  specialNotes?: string;
}

// Sample service areas for Miami-area beauty salon
export const serviceAreas: ServiceArea[] = [
  {
    id: 'miami-downtown',
    name: 'Downtown Miami',
    slug: 'downtown-miami-mobile-beauty-services',
    city: 'Miami',
    state: 'FL',
    zipCodes: ['33130', '33131', '33132'],
    coordinates: { lat: 25.7617, lng: -80.1918 },
    radius: 5,
    landmarks: ['Bayfront Park', 'AmericanAirlines Arena', 'Miami-Dade Government Center', 'Biscayne Bay'],
    neighborhoods: ['Downtown', 'Park West', 'Omni', 'Arts & Entertainment District'],
    description: 'Professional mobile beauty services serving downtown Miami\'s bustling business district and residential towers.',
    travelFee: 25,
    isPrimary: true,
    population: 65000,
    medianIncome: 75000,
    demographics: {
      ageGroups: { '25-34': 35, '35-44': 28, '45-54': 22, '18-24': 15 },
      interests: ['professional services', 'luxury lifestyle', 'convenience', 'corporate events']
    },
    seoData: {
      title: 'Mobile Hair & Makeup Services Downtown Miami | HB Beauty',
      metaDescription: 'Professional mobile beauty services in Downtown Miami. Hair styling, makeup, and salon services delivered to your door. Book your appointment today!',
      keywords: ['mobile hair stylist downtown miami', 'mobile makeup artist miami', 'downtown miami beauty services'],
      localKeywords: ['Brickell mobile beauty', 'downtown miami hair stylist', 'mobile salon downtown miami']
    },
    businessHours: {
      'Monday': '8:00 AM - 7:00 PM',
      'Tuesday': '8:00 AM - 7:00 PM',
      'Wednesday': '8:00 AM - 7:00 PM',
      'Thursday': '8:00 AM - 8:00 PM',
      'Friday': '8:00 AM - 8:00 PM',
      'Saturday': '7:00 AM - 6:00 PM',
      'Sunday': '9:00 AM - 5:00 PM'
    },
    specialNotes: 'Popular for corporate clients and high-rise residents'
  },
  {
    id: 'coral-gables',
    name: 'Coral Gables',
    slug: 'coral-gables-mobile-hair-makeup-services',
    city: 'Coral Gables',
    state: 'FL',
    zipCodes: ['33134', '33146', '33156'],
    coordinates: { lat: 25.7214, lng: -80.2683 },
    radius: 7,
    landmarks: ['Miracle Mile', 'University of Miami', 'Fairchild Tropical Botanic Garden', 'Coral Gables City Hall'],
    neighborhoods: ['The Gables', 'Coral Gables Proper', 'University Area', 'South Gables'],
    description: 'Luxury mobile beauty services for Coral Gables\' affluent community, including bridal and special occasion styling.',
    travelFee: 35,
    isPrimary: true,
    population: 51000,
    medianIncome: 95000,
    demographics: {
      ageGroups: { '35-44': 32, '45-54': 28, '25-34': 25, '55-64': 15 },
      interests: ['luxury services', 'bridal services', 'special occasions', 'premium beauty']
    },
    seoData: {
      title: 'Luxury Mobile Beauty Services Coral Gables | Hair & Makeup at Home',
      metaDescription: 'Premium mobile hair and makeup services in Coral Gables. Bridal, special events, and luxury beauty treatments at your location.',
      keywords: ['coral gables mobile hair stylist', 'luxury mobile beauty coral gables', 'bridal hair makeup coral gables'],
      localKeywords: ['miracle mile beauty services', 'university of miami area hair stylist', 'coral gables bridal makeup']
    },
    specialNotes: 'High-end clientele, premium service expectations, popular for weddings'
  },
  {
    id: 'south-beach',
    name: 'South Beach',
    slug: 'south-beach-mobile-makeup-hair-services',
    city: 'Miami Beach',
    state: 'FL',
    zipCodes: ['33139'],
    coordinates: { lat: 25.7907, lng: -80.1300 },
    radius: 4,
    landmarks: ['Art Deco District', 'Ocean Drive', 'Lincoln Road', 'South Beach'],
    neighborhoods: ['South of Fifth', 'Art Deco District', 'Mid-Beach'],
    description: 'Glamorous mobile beauty services for South Beach\'s vibrant entertainment and hospitality scene.',
    travelFee: 40,
    isPrimary: true,
    population: 25000,
    medianIncome: 85000,
    demographics: {
      ageGroups: { '25-34': 42, '18-24': 25, '35-44': 20, '45-54': 13 },
      interests: ['photography', 'entertainment', 'fashion', 'nightlife', 'beach lifestyle']
    },
    seoData: {
      title: 'South Beach Mobile Hair & Makeup Artist | Photoshoot & Event Beauty',
      metaDescription: 'Professional mobile makeup artist and hair stylist serving South Beach. Perfect for photoshoots, events, and glamorous occasions.',
      keywords: ['south beach makeup artist', 'mobile hair stylist south beach', 'photoshoot makeup miami beach'],
      localKeywords: ['ocean drive makeup artist', 'art deco district beauty', 'lincoln road hair services']
    },
    specialNotes: 'High demand for photoshoot and entertainment industry clients'
  },
  {
    id: 'brickell',
    name: 'Brickell',
    slug: 'brickell-mobile-beauty-hair-makeup-services',
    city: 'Miami',
    state: 'FL',
    zipCodes: ['33129', '33131'],
    coordinates: { lat: 25.7663, lng: -80.1936 },
    radius: 6,
    landmarks: ['Brickell City Centre', 'Brickell Key', 'Mary Brickell Village', 'Biscayne Bay'],
    neighborhoods: ['Brickell', 'Brickell Key', 'The Roads'],
    description: 'Executive mobile beauty services for Brickell\'s upscale residential and business community.',
    travelFee: 30,
    isPrimary: true,
    population: 35000,
    medianIncome: 105000,
    demographics: {
      ageGroups: { '25-34': 38, '35-44': 30, '45-54': 20, '18-24': 12 },
      interests: ['executive services', 'luxury lifestyle', 'convenience', 'professional networking']
    },
    seoData: {
      title: 'Brickell Mobile Hair & Makeup Services | Executive Beauty at Home',
      metaDescription: 'Premium mobile beauty services in Brickell Miami. Professional hair styling and makeup for executives and luxury residents.',
      keywords: ['brickell mobile hair stylist', 'executive beauty services brickell', 'luxury mobile makeup brickell'],
      localKeywords: ['brickell city centre beauty', 'brickell key hair services', 'mary brickell village makeup']
    },
    specialNotes: 'Professional clientele, early morning and evening appointments popular'
  },
  {
    id: 'coconut-grove',
    name: 'Coconut Grove',
    slug: 'coconut-grove-mobile-hair-makeup-beauty',
    city: 'Miami',
    state: 'FL',
    zipCodes: ['33133'],
    coordinates: { lat: 25.7282, lng: -80.2441 },
    radius: 8,
    landmarks: ['CocoWalk', 'Peacock Park', 'Vizcaya Museum', 'Dinner Key Marina'],
    neighborhoods: ['Coconut Grove', 'The Village', 'Peacock Park Area'],
    description: 'Bohemian-chic mobile beauty services for Coconut Grove\'s artistic and family-oriented community.',
    travelFee: 35,
    isPrimary: false,
    population: 20000,
    medianIncome: 80000,
    demographics: {
      ageGroups: { '35-44': 35, '25-34': 25, '45-54': 25, '18-24': 15 },
      interests: ['artistic lifestyle', 'family services', 'natural beauty', 'special occasions']
    },
    seoData: {
      title: 'Coconut Grove Mobile Beauty Services | Natural Hair & Makeup Styling',
      metaDescription: 'Artistic mobile beauty services in Coconut Grove. Natural styling, family-friendly appointments, and special occasion beauty.',
      keywords: ['coconut grove mobile hair stylist', 'coconut grove makeup artist', 'family beauty services coconut grove'],
      localKeywords: ['cocowalk area beauty services', 'peacock park hair stylist', 'coconut grove bridal makeup']
    },
    specialNotes: 'Family-friendly services, natural and organic beauty preferences'
  },
  {
    id: 'wynwood',
    name: 'Wynwood',
    slug: 'wynwood-mobile-beauty-creative-hair-makeup',
    city: 'Miami',
    state: 'FL',
    zipCodes: ['33127', '33137'],
    coordinates: { lat: 25.8010, lng: -80.1994 },
    radius: 5,
    landmarks: ['Wynwood Walls', 'Wynwood Art District', 'Wynwood Marketplace', 'Design District'],
    neighborhoods: ['Wynwood', 'Arts District', 'Fashion District'],
    description: 'Creative mobile beauty services for Wynwood\'s artistic community and fashion-forward residents.',
    travelFee: 30,
    isPrimary: false,
    population: 15000,
    medianIncome: 65000,
    demographics: {
      ageGroups: { '25-34': 45, '18-24': 25, '35-44': 20, '45-54': 10 },
      interests: ['creative styling', 'artistic expression', 'fashion', 'photography', 'unique looks']
    },
    seoData: {
      title: 'Wynwood Creative Mobile Beauty | Artistic Hair & Makeup Services',
      metaDescription: 'Creative mobile beauty services in Wynwood Miami. Artistic hair styling, bold makeup, and fashion-forward looks for the arts district.',
      keywords: ['wynwood mobile makeup artist', 'creative hair stylist wynwood', 'artistic beauty services miami'],
      localKeywords: ['wynwood walls area beauty', 'design district hair services', 'wynwood arts district makeup']
    },
    specialNotes: 'Creative and bold styling preferences, popular with artists and influencers'
  }
];

export default serviceAreas;
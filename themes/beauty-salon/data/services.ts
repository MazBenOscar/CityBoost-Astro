// Beauty Salon Services Data Structure
export interface Service {
  id: string;
  name: string;
  description?: string;
  priceRange: {
    min: number;
    max?: number;
  };
  duration?: string;
  category: string;
  subcategory?: string;
  keywords?: string[];
  mobileAvailable: boolean;
  inSalonAvailable: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  services: Service[];
}

export const beautyServices: ServiceCategory[] = [
  {
    id: 'hair-cutting',
    name: 'Hair Cutting Services',
    icon: 'scissors',
    description: 'Professional haircuts for all hair lengths and styles',
    services: [
      {
        id: 'womens-haircut-short',
        name: "Women's Haircuts (Short Hair)",
        priceRange: { min: 65, max: 85 },
        duration: '45-60 min',
        category: 'hair-cutting',
        keywords: ['womens haircut', 'short hair', 'pixie cut', 'bob cut'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'womens-haircut-medium-long',
        name: "Women's Haircuts (Medium/Long Hair)",
        priceRange: { min: 75, max: 120 },
        duration: '60-75 min',
        category: 'hair-cutting',
        keywords: ['womens haircut', 'long hair', 'layers', 'trim'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'kids-haircuts',
        name: 'Kids Haircuts',
        priceRange: { min: 35, max: 55 },
        duration: '30-45 min',
        category: 'hair-cutting',
        keywords: ['kids haircut', 'children hair', 'boys haircut', 'girls haircut'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring Services',
    icon: 'palette',
    description: 'Expert hair coloring, highlights, and color correction services',
    services: [
      // Highlights & Lightening
      {
        id: 'balayage-full-head',
        name: 'Balayage Full Head',
        priceRange: { min: 180, max: 280 },
        duration: '3-4 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['balayage', 'full head highlights', 'hand painted highlights'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'balayage-half-head',
        name: 'Balayage Half Head',
        priceRange: { min: 120, max: 180 },
        duration: '2-3 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['balayage', 'half head highlights', 'partial balayage'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'full-head-highlights',
        name: 'Full-Head Highlights',
        priceRange: { min: 150, max: 220 },
        duration: '2.5-3.5 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['full head highlights', 'foil highlights', 'blonde highlights'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'half-head-highlights',
        name: 'Half-Head Highlights',
        priceRange: { min: 95, max: 150 },
        duration: '1.5-2.5 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['half head highlights', 'partial highlights', 'face framing highlights'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'baby-lights-full-head',
        name: 'Baby-Lights Full Head',
        priceRange: { min: 200, max: 300 },
        duration: '3-4 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['baby lights', 'micro highlights', 'fine highlights'],
        mobileAvailable: false,
        inSalonAvailable: true
      },
      {
        id: 'baby-lights-half-head',
        name: 'Baby-Lights Half Head',
        priceRange: { min: 140, max: 200 },
        duration: '2-3 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['baby lights', 'partial micro highlights'],
        mobileAvailable: false,
        inSalonAvailable: true
      },
      {
        id: 'balayage-baby-lights-combo',
        name: 'Balayage & Baby-lights Combo',
        priceRange: { min: 250, max: 380 },
        duration: '4-5 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['balayage baby lights', 'combo highlights', 'dimensional color'],
        mobileAvailable: false,
        inSalonAvailable: true
      },
      {
        id: 'bleach-roots-touch-up',
        name: 'Bleach Roots Touch Up',
        priceRange: { min: 85, max: 130 },
        duration: '1.5-2 hours',
        category: 'hair-coloring',
        subcategory: 'highlights-lightening',
        keywords: ['bleach touch up', 'root bleach', 'blonde maintenance'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      // Solid Color Services
      {
        id: 'roots-touch-up-color',
        name: 'Roots Touch Up Color',
        priceRange: { min: 65, max: 95 },
        duration: '1-1.5 hours',
        category: 'hair-coloring',
        subcategory: 'solid-color',
        keywords: ['root touch up', 'color retouch', 'gray coverage'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'full-hair-color-short',
        name: 'Full Hair Color (Short Hair)',
        priceRange: { min: 85, max: 120 },
        duration: '1.5-2 hours',
        category: 'hair-coloring',
        subcategory: 'solid-color',
        keywords: ['full hair color', 'single process color', 'all over color'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'full-hair-color-medium',
        name: 'Full Hair Color (Medium Hair)',
        priceRange: { min: 95, max: 140 },
        duration: '1.5-2.5 hours',
        category: 'hair-coloring',
        subcategory: 'solid-color',
        keywords: ['full hair color medium', 'single process'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'full-hair-color-long',
        name: 'Full Hair Color (Long Hair)',
        priceRange: { min: 110, max: 160 },
        duration: '2-2.5 hours',
        category: 'hair-coloring',
        subcategory: 'solid-color',
        keywords: ['full hair color long', 'long hair coloring'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'solid-color-application',
        name: 'Solid Color Application',
        priceRange: { min: 75, max: 140 },
        duration: '1.5-2.5 hours',
        category: 'hair-coloring',
        subcategory: 'solid-color',
        keywords: ['solid color', 'single process', 'permanent color'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'color-correction',
        name: 'Color Correction',
        priceRange: { min: 200, max: 500 },
        duration: '4-8 hours',
        category: 'hair-coloring',
        subcategory: 'solid-color',
        keywords: ['color correction', 'fix hair color', 'color repair'],
        mobileAvailable: false,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling Services',
    icon: 'wind',
    description: 'Professional styling, blowouts, and special occasion hair',
    services: [
      {
        id: 'wash-blow-dry',
        name: 'Wash and Blow Dry',
        priceRange: { min: 45, max: 75 },
        duration: '45-60 min',
        category: 'hair-styling',
        keywords: ['wash and blow dry', 'blowout', 'hair wash'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'styling-short-hair',
        name: 'Hairstyling Short Hair (with blow dry)',
        priceRange: { min: 55, max: 85 },
        duration: '45-60 min',
        category: 'hair-styling',
        keywords: ['short hair styling', 'blow dry styling'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'styling-medium-hair',
        name: 'Hairstyling Medium Hair (with blow dry)',
        priceRange: { min: 65, max: 95 },
        duration: '60-75 min',
        category: 'hair-styling',
        keywords: ['medium hair styling', 'blow dry medium hair'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'styling-long-hair',
        name: 'Hairstyling Long Hair (with blow dry)',
        priceRange: { min: 75, max: 120 },
        duration: '75-90 min',
        category: 'hair-styling',
        keywords: ['long hair styling', 'blow dry long hair'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'curls-dry-hair',
        name: 'Curls in Dry Hair',
        priceRange: { min: 45, max: 75 },
        duration: '30-45 min',
        category: 'hair-styling',
        keywords: ['curls', 'curling iron', 'waves'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'straightening-dry-hair',
        name: 'Straightening in Dry Hair',
        priceRange: { min: 35, max: 65 },
        duration: '30-45 min',
        category: 'hair-styling',
        keywords: ['hair straightening', 'flat iron', 'sleek hair'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'formal-hair-styling',
        name: 'Formal Hair Styling',
        priceRange: { min: 85, max: 150 },
        duration: '60-90 min',
        category: 'hair-styling',
        keywords: ['formal hair', 'special occasion hair', 'updo', 'prom hair'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments & Therapy',
    icon: 'sparkles',
    description: 'Restorative treatments for healthy, beautiful hair',
    services: [
      {
        id: 'keratin-treatment',
        name: 'Keratin Treatment',
        priceRange: { min: 180, max: 350 },
        duration: '2-3 hours',
        category: 'hair-treatments',
        keywords: ['keratin treatment', 'brazilian blowout', 'hair smoothing'],
        mobileAvailable: false,
        inSalonAvailable: true
      },
      {
        id: 'botox-hair-treatment',
        name: 'Botox Hair Treatment',
        priceRange: { min: 150, max: 280 },
        duration: '1.5-2.5 hours',
        category: 'hair-treatments',
        keywords: ['hair botox', 'hair repair treatment', 'deep conditioning'],
        mobileAvailable: false,
        inSalonAvailable: true
      },
      {
        id: 'hair-mask-treatment',
        name: 'Restoring Hair Mask Treatment',
        priceRange: { min: 65, max: 120 },
        duration: '45-75 min',
        category: 'hair-treatments',
        keywords: ['hair mask', 'deep conditioning', 'hair repair'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'toning-hair-mask-blonde',
        name: 'Restoring and Toning Hair Mask (Blonde Hair)',
        priceRange: { min: 75, max: 130 },
        duration: '60-90 min',
        category: 'hair-treatments',
        keywords: ['blonde hair mask', 'toning treatment', 'purple mask'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'hot-oil-massage',
        name: 'Indian Hot Oil Head Massage',
        priceRange: { min: 55, max: 95 },
        duration: '45-60 min',
        category: 'hair-treatments',
        keywords: ['hot oil massage', 'scalp massage', 'indian hair treatment'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'scalp-treatment',
        name: 'Exfoliating Scalp Treatment',
        priceRange: { min: 45, max: 85 },
        duration: '30-45 min',
        category: 'hair-treatments',
        keywords: ['scalp treatment', 'scalp exfoliation', 'dandruff treatment'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'perm-long-hair',
        name: 'Perm (Long Hair)',
        priceRange: { min: 120, max: 220 },
        duration: '2-3 hours',
        category: 'hair-treatments',
        keywords: ['perm', 'permanent wave', 'curly perm'],
        mobileAvailable: false,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'makeup-services',
    name: 'Makeup Services',
    icon: 'brush',
    description: 'Professional makeup for all occasions',
    services: [
      {
        id: 'full-face-makeup',
        name: 'Full Face Makeup',
        priceRange: { min: 75, max: 150 },
        duration: '45-75 min',
        category: 'makeup-services',
        keywords: ['full face makeup', 'professional makeup', 'makeup application'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'bridal-makeup',
        name: 'Bridal Makeup',
        priceRange: { min: 150, max: 250 },
        duration: '75-120 min',
        category: 'makeup-services',
        keywords: ['bridal makeup', 'wedding makeup', 'bride makeup'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'bridal-makeup-trial',
        name: 'Bridal Makeup Trial',
        priceRange: { min: 100, max: 180 },
        duration: '90-120 min',
        category: 'makeup-services',
        keywords: ['makeup trial', 'bridal trial', 'wedding makeup trial'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'bridesmaids-makeup',
        name: 'Bridesmaids Makeup',
        priceRange: { min: 85, max: 150 },
        duration: '45-75 min',
        category: 'makeup-services',
        keywords: ['bridesmaids makeup', 'wedding party makeup'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'photoshoot-makeup',
        name: 'Photoshoot Makeup',
        priceRange: { min: 100, max: 200 },
        duration: '60-90 min',
        category: 'makeup-services',
        keywords: ['photoshoot makeup', 'photography makeup', 'editorial makeup'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'formal-event-makeup',
        name: 'Formal Event Makeup',
        priceRange: { min: 85, max: 150 },
        duration: '60-75 min',
        category: 'makeup-services',
        keywords: ['formal makeup', 'special event makeup', 'party makeup'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'hair-extensions',
    name: 'Hair Extensions',
    icon: 'plus',
    description: 'Professional hair extension installation and consultation',
    services: [
      {
        id: 'extension-installation',
        name: 'Hair Extension Installation (Multiple Types)',
        priceRange: { min: 200, max: 800 },
        duration: '2-4 hours',
        category: 'hair-extensions',
        keywords: ['hair extensions', 'extension installation', 'hair length', 'tape extensions', 'sew in extensions'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'extension-consultation',
        name: 'Hair Extension Consultation',
        priceRange: { min: 25, max: 50 },
        duration: '30 min',
        category: 'hair-extensions',
        keywords: ['extension consultation', 'hair extension advice'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'eyebrow-facial',
    name: 'Eyebrow & Facial Services',
    icon: 'eye',
    description: 'Threading and facial hair services',
    services: [
      {
        id: 'face-threading',
        name: 'Face Threading',
        priceRange: { min: 35, max: 65 },
        duration: '30-45 min',
        category: 'eyebrow-facial',
        keywords: ['face threading', 'facial hair removal', 'threading'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'eyebrow-threading',
        name: 'Eyebrow Threading',
        priceRange: { min: 25, max: 45 },
        duration: '15-30 min',
        category: 'eyebrow-facial',
        keywords: ['eyebrow threading', 'brow shaping', 'eyebrow grooming'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'add-on-specialty',
    name: 'Add-On & Specialty Services',
    icon: 'star',
    description: 'Specialty treatments and add-on services',
    services: [
      {
        id: 'toner-application',
        name: 'Toner Application',
        priceRange: { min: 35, max: 65 },
        duration: '20-30 min',
        category: 'add-on-specialty',
        keywords: ['hair toner', 'color toning', 'blonde toner'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'cocktail-shampoo',
        name: 'Cocktail Shampoo',
        priceRange: { min: 25, max: 45 },
        duration: '15-20 min',
        category: 'add-on-specialty',
        keywords: ['cocktail shampoo', 'specialty shampoo', 'treatment shampoo'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'shadow-root-smudge',
        name: 'Shadow Root/Smudge Toner',
        priceRange: { min: 45, max: 85 },
        duration: '30-45 min',
        category: 'add-on-specialty',
        keywords: ['shadow root', 'smudge root', 'root blending'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'olaplex-treatment',
        name: 'Olaplex Treatment',
        priceRange: { min: 45, max: 75 },
        duration: '20-30 min',
        category: 'add-on-specialty',
        keywords: ['olaplex', 'bond builder', 'hair strengthening'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'henna-art',
        name: 'Henna Art (Hand Designs)',
        priceRange: { min: 35, max: 150 },
        duration: '30-90 min',
        category: 'add-on-specialty',
        keywords: ['henna art', 'mehndi', 'henna tattoo', 'hand henna'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  },
  {
    id: 'consultation-services',
    name: 'Consultation Services',
    icon: 'chat',
    description: 'Expert consultations for all beauty needs',
    services: [
      {
        id: 'free-hair-consultation',
        name: 'Free Hair Consultations',
        priceRange: { min: 0, max: 0 },
        duration: '15-20 min',
        category: 'consultation-services',
        keywords: ['free consultation', 'hair consultation', 'hair advice'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'color-consultation',
        name: 'Color Consultation',
        priceRange: { min: 25, max: 50 },
        duration: '20-30 min',
        category: 'consultation-services',
        keywords: ['color consultation', 'hair color advice', 'color matching'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'extension-consultation-detailed',
        name: 'Extension Consultation',
        priceRange: { min: 25, max: 50 },
        duration: '30 min',
        category: 'consultation-services',
        keywords: ['extension consultation', 'hair extension advice'],
        mobileAvailable: true,
        inSalonAvailable: true
      },
      {
        id: 'makeup-consultation',
        name: 'Makeup Consultation',
        priceRange: { min: 35, max: 65 },
        duration: '30-45 min',
        category: 'consultation-services',
        keywords: ['makeup consultation', 'makeup advice', 'color matching'],
        mobileAvailable: true,
        inSalonAvailable: true
      }
    ]
  }
];

// Service delivery options
export const serviceDeliveryOptions = [
  {
    id: 'in-salon',
    name: 'In-Salon Services',
    description: 'Full service beauty treatments in our luxurious salon environment',
    icon: 'building-storefront',
    benefits: ['Complete equipment access', 'Full treatment menu', 'Relaxing atmosphere', 'No travel fees']
  },
  {
    id: 'mobile-services',
    name: 'Mobile Services (HB Beauty)',
    description: 'Professional beauty services in the comfort of your own space',
    icon: 'truck',
    benefits: ['Convenience at home', 'Perfect for groups', 'No travel required', 'Personalized attention'],
    travelFee: 'Travel fees apply based on distance'
  },
  {
    id: 'wedding-events',
    name: 'Wedding & Event On-Location Services',
    description: 'Special occasion beauty services at your venue',
    icon: 'heart',
    benefits: ['Bridal party services', 'On-location convenience', 'Timeline coordination', 'Stress-free preparation']
  },
  {
    id: 'university-area',
    name: 'University Area Services',
    description: 'Convenient services for students and university community',
    icon: 'academic-cap',
    benefits: ['Student-friendly pricing', 'Flexible scheduling', 'Quick services', 'Group bookings available']
  },
  {
    id: 'corporate-professional',
    name: 'Corporate/Professional Services',
    description: 'Executive grooming and professional styling services',
    icon: 'briefcase',
    benefits: ['Professional styling', 'Quick turnaround', 'Corporate packages', 'Executive consultations']
  }
];

// Function to get all services across all categories
export function getAllServices(): Service[] {
  return beautyServices.flatMap(category => category.services);
}

// Function to get services by category
export function getServicesByCategory(categoryId: string): Service[] {
  const category = beautyServices.find(cat => cat.id === categoryId);
  return category ? category.services : [];
}

// Function to get service categories
export function getServiceCategories(): ServiceCategory[] {
  return beautyServices;
}

// Function to get mobile services only
export function getMobileServices(): Service[] {
  return getAllServices().filter(service => service.mobileAvailable);
}

// Function to get in-salon services only
export function getInSalonServices(): Service[] {
  return getAllServices().filter(service => service.inSalonAvailable);
}

export default beautyServices;
# Beauty Salon Theme

A complete, production-ready theme designed specifically for hair salons, makeup artists, and beauty professionals. This theme combines elegant design with practical functionality to help beauty businesses showcase their services and attract clients.

## 🎨 Design Features

- **Rose/Pink Color Palette** - Sophisticated pink and gold colors perfect for beauty industry
- **Elegant Typography** - Playfair Display headings with Dancing Script accents
- **Luxury Aesthetics** - Soft gradients, gentle animations, and premium visual elements
- **Mobile-First Design** - Fully responsive across all devices
- **Beauty-Focused Components** - Custom components designed for beauty services

## 💄 Key Components

### SalonHero.astro
- Stunning hero section with appointment booking CTA
- Special offers display
- Contact information and hours
- Floating testimonial elements
- Animated background decorations

### ServiceMenu.astro
- Categorized service display (Hair, Makeup, Skincare, etc.)
- Pricing and duration information
- Popular service badges
- Book now buttons for each service
- Feature lists and descriptions

### BookingWidget.astro
- Complete appointment booking form
- Service selection dropdown
- Date and time picker
- Stylist preferences
- New client discounts
- Form validation and confirmation

### BeautyLayout.astro
- Professional header with logo and navigation
- Beauty industry schema markup for SEO
- Social media integration
- Contact information in footer
- Scroll-to-top functionality

## 📁 Theme Structure

```
themes/beauty-salon/
├── components/          # Theme-specific components
│   ├── SalonHero.astro
│   ├── ServiceMenu.astro
│   └── BookingWidget.astro
├── layouts/            # Theme layouts
│   └── BeautyLayout.astro
├── pages/              # Theme pages
│   └── index.astro     # Demo page
├── styles/             # Theme styles
│   └── beauty-theme.css
├── content/            # Content templates
├── assets/             # Theme assets
├── theme.config.ts     # Theme configuration
└── README.md          # This file
```

## 🔧 Configuration

The theme is configured via `theme.config.ts`:

```typescript
export const beautyThemeConfig: ThemeConfig = {
  id: 'beauty-salon',
  name: 'Hair & Makeup Salon',
  category: 'Beauty Industry',
  
  colors: {
    primary: { /* Rose/Pink palette */ },
    secondary: { /* Gold/Orange palette */ },
    accent: { /* Neutral grays */ }
  },
  
  components: {
    hero: 'SalonHero',
    services: 'ServiceMenu',
    contact: 'BookingWidget'
  },
  
  settings: {
    showBookingWidget: true,
    enableGalleryFilter: true,
    showPricing: true,
    socialMediaIntegration: ['instagram', 'facebook', 'pinterest']
  }
};
```

## 🎯 Target Industries

- Hair Salons
- Makeup Artists
- Beauty Spas
- Nail Salons
- Bridal Services
- Estheticians
- Beauty Studios

## 🚀 Getting Started

### 1. View the Demo
Visit the demo page at `/themes/beauty-salon/pages/index.astro` to see the theme in action.

### 2. Customize Your Data
Update the `salonData` object in your pages:

```typescript
const salonData = {
  name: 'Your Salon Name',
  location: 'Your Location',
  tagline: 'Your Tagline',
  description: 'Your description...',
  phone: '(555) YOUR-NUMBER',
  bookingUrl: '/your-booking-page',
  hours: 'Your business hours',
  specialOffer: 'Your special offer'
};
```

### 3. Add Your Services
Customize the services array with your actual offerings:

```typescript
const yourServices: BeautyService[] = [
  {
    id: 'your-service',
    name: 'Service Name',
    category: 'hair', // or 'makeup', 'skincare', etc.
    description: 'Service description',
    duration: 60, // minutes
    price: { min: 100, max: 200, currency: 'USD' },
    features: ['Feature 1', 'Feature 2'],
    isPopular: true // optional
  }
  // ... more services
];
```

### 4. Configure Booking
Set up your booking system integration in `BookingWidget.astro`. The component supports:
- Custom form actions
- Third-party booking systems (Calendly, Acuity, etc.)
- Direct phone booking
- Email notifications

### 5. SEO & Schema
The theme includes optimized SEO and schema markup for beauty businesses:
- LocalBusiness schema
- BeautySalon specific markup
- Service offerings
- Contact information
- Reviews and ratings

## 🎨 Customization

### Colors
The theme uses CSS custom properties for easy color customization:

```css
:root {
  --beauty-primary-500: #ec4899;   /* Main brand color */
  --beauty-secondary-500: #ed771e; /* Accent color */
  --beauty-accent-700: #334155;    /* Text color */
}
```

### Typography
Font families can be changed in the CSS:

```css
:root {
  --beauty-font-heading: 'Your Heading Font', serif;
  --beauty-font-body: 'Your Body Font', sans-serif;
  --beauty-font-accent: 'Your Accent Font', cursive;
}
```

### Components
All components accept props for customization:

```astro
<ServiceMenu 
  showPricing={true}
  showBookingButtons={true}
  services={yourServices}
/>

<BookingWidget 
  showServiceSelection={true}
  compactMode={false}
  formId="your-form-id"
/>
```

## 📱 Responsive Design

The theme is fully responsive with:
- Mobile-first approach
- Touch-friendly interfaces
- Optimized forms for mobile booking
- Compressed images and fast loading
- Accessibility features

## 🔗 Integration

### CityBoost Admin Dashboard
The theme is designed to integrate with the CityBoost admin dashboard:
- Theme switching capability
- Content management
- Booking system integration
- Analytics and reporting
- AI content generation

### Third-Party Services
Supports integration with:
- **Booking Systems**: Calendly, Acuity Scheduling, Booksy
- **Payment Processing**: Square, Stripe, PayPal
- **Review Platforms**: Google Reviews, Yelp
- **Social Media**: Instagram feed, Facebook reviews
- **Email Marketing**: Mailchimp, Constant Contact

## 📈 SEO Features

- Beauty industry-specific schema markup
- Local business optimization
- Service-specific landing pages
- Review schema integration
- Social media meta tags
- Fast loading performance
- Mobile-optimized experience

## 🎪 Demo Content

The theme includes realistic demo content:
- Sample salon information
- Representative services and pricing
- Team member profiles
- Client testimonials
- Before/after gallery placeholders

## 📧 Support

For theme support and customization:
- Check the main CityBoost documentation
- Review the theme configuration options
- See the component prop interfaces
- Contact support for custom modifications

---

**Note**: This theme is part of the CityBoost theme ecosystem and designed to work seamlessly with the core CityBoost infrastructure while maintaining complete standalone functionality.
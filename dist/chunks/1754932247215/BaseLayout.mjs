import { createAstro, createComponent, addAttribute, renderTemplate, renderComponent, Fragment, unescapeHTML, maybeRenderHead, defineStyleVars, renderHead, renderSlot } from './astro/server.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                */

const SITE = {
  name: "CityBoost Local SEO",
  description: "Professional local SEO website boilerplate with AI-powered content generation.",
  url: process.env.NODE_ENV === "production" ? "https://cityboost-astro.pages.dev" : "http://localhost:4321",
  defaultImage: "/images/og-default.jpg",
  locale: "en-US",
  twitterHandle: "@cityboost",
  author: "CityBoost Team"
};
const NAVIGATION = {
  main: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Locations", href: "/locations" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" }
  ],
  footer: {
    services: [
      { name: "Local SEO", href: "/services/local-seo" },
      { name: "Google My Business", href: "/services/google-my-business" },
      { name: "Content Marketing", href: "/services/content-marketing" },
      { name: "Review Management", href: "/services/review-management" }
    ],
    locations: [
      { name: "New York", href: "/locations/new-york" },
      { name: "Los Angeles", href: "/locations/los-angeles" },
      { name: "Chicago", href: "/locations/chicago" },
      { name: "Houston", href: "/locations/houston" }
    ],
    legal: [
      { name: "Privacy Policy", href: "/legal/privacy" },
      { name: "Terms of Service", href: "/legal/terms" },
      { name: "Cookie Policy", href: "/legal/cookies" }
    ]
  }
};
const THEMES = {
  "professional-blue": {
    name: "Professional Blue",
    primary: "professional",
    description: "Clean, trustworthy blue theme for professional services",
    colors: {
      primary: "#2563eb",
      secondary: "#1e40af",
      accent: "#3b82f6",
      background: "#f8fafc",
      surface: "#ffffff",
      text: "#1e293b"
    }
  },
  "local-green": {
    name: "Local Green",
    primary: "local",
    description: "Fresh green theme for local businesses and eco-friendly services",
    colors: {
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399",
      background: "#f0fdf4",
      surface: "#ffffff",
      text: "#1f2937"
    }
  },
  "modern-dark": {
    name: "Modern Dark",
    primary: "modern",
    description: "Sleek dark theme for tech and modern businesses",
    colors: {
      primary: "#6366f1",
      secondary: "#4f46e5",
      accent: "#8b5cf6",
      background: "#0f172a",
      surface: "#1e293b",
      text: "#f1f5f9"
    }
  },
  "warm-orange": {
    name: "Warm Orange",
    primary: "warm",
    description: "Energetic orange theme for creative and hospitality businesses",
    colors: {
      primary: "#f59e0b",
      secondary: "#d97706",
      accent: "#fbbf24",
      background: "#fffbeb",
      surface: "#ffffff",
      text: "#1f2937"
    }
  }
};
const DEFAULT_BUSINESS = {
  name: "Local Business Name",
  description: "We provide exceptional services to help your business grow and succeed.",
  primaryLocation: "Your City, State",
  phone: "(555) 123-4567",
  email: "info@yourbusiness.com",
  address: "123 Business St, Your City, State 12345",
  hours: {
    monday: "9:00 AM - 5:00 PM",
    tuesday: "9:00 AM - 5:00 PM",
    wednesday: "9:00 AM - 5:00 PM",
    thursday: "9:00 AM - 5:00 PM",
    friday: "9:00 AM - 5:00 PM",
    saturday: "Closed",
    sunday: "Closed"
  }
};
const SEO_DEFAULTS = {
  titleTemplate: "%s | CityBoost Local SEO",
  defaultTitle: "CityBoost - Local SEO Website Boilerplate",
  description: "Production-ready Astro boilerplate for local SEO websites with AI-powered content generation.",
  keywords: ["local SEO", "astro", "website template", "AI content", "local business"]};
function generatePageTitle(title) {
  if (!title) return SEO_DEFAULTS.defaultTitle;
  return SEO_DEFAULTS.titleTemplate.replace("%s", title);
}
function generateMetaDescription(description) {
  return description || SEO_DEFAULTS.description;
}
function generateCanonicalUrl(path) {
  return `${SITE.url}${path}`;
}
function getThemeColors(themeName = "professional-blue") {
  const theme = THEMES[themeName];
  return {
    "--color-primary": theme.colors.primary,
    "--color-secondary": theme.colors.secondary,
    "--color-accent": theme.colors.accent,
    "--color-background": theme.colors.background,
    "--color-surface": theme.colors.surface,
    "--color-text": theme.colors.text
  };
}
function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: DEFAULT_BUSINESS.name,
    description: DEFAULT_BUSINESS.description,
    url: SITE.url,
    telephone: DEFAULT_BUSINESS.phone,
    email: DEFAULT_BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: DEFAULT_BUSINESS.address?.split(",")[0],
      addressLocality: DEFAULT_BUSINESS.primaryLocation.split(",")[0],
      addressRegion: DEFAULT_BUSINESS.primaryLocation.split(",")[1]?.trim()
    },
    openingHours: Object.entries(DEFAULT_BUSINESS.hours).map(
      ([day, hours]) => `${day.charAt(0).toUpperCase() + day.slice(1)} ${hours}`
    )
  };
}
function formatDate$1(date) {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function calculateReadingTime$1(content) {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro$3 = createAstro("https://cityboost-astro.pages.dev");
const $$SEOHead = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$SEOHead;
  const {
    title,
    description,
    image = SITE.defaultImage,
    article,
    service,
    business,
    noindex = false,
    canonicalUrl
  } = Astro2.props;
  const pageTitle = generatePageTitle(title);
  const pageDescription = generateMetaDescription(description);
  const pageImage = image.startsWith("http") ? image : `${SITE.url}${image}`;
  const canonical = canonicalUrl || generateCanonicalUrl(Astro2.url.pathname);
  let schemaMarkup = [];
  schemaMarkup.push({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/blog?search={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  });
  if (article) {
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      author: {
        "@type": "Organization",
        name: article.author
      },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/images/logo.png`
        }
      },
      datePublished: article.publishDate,
      dateModified: article.modifiedDate || article.publishDate,
      image: article.image || pageImage,
      url: article.url,
      mainEntityOfPage: article.url
    };
    schemaMarkup.push(articleSchema);
  }
  if (service) {
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: {
        "@type": "LocalBusiness",
        name: service.provider
      },
      url: service.url
    };
    if (service.areaServed) {
      serviceSchema.areaServed = {
        "@type": "City",
        name: service.areaServed
      };
    }
    schemaMarkup.push(serviceSchema);
  }
  if (business) {
    const businessSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: business.name,
      description: business.description,
      url: SITE.url
    };
    if (business.phone) {
      businessSchema.telephone = business.phone;
    }
    if (business.address && business.city && business.state) {
      businessSchema.address = {
        "@type": "PostalAddress",
        streetAddress: business.address,
        addressLocality: business.city,
        addressRegion: business.state,
        postalCode: business.postalCode || "",
        addressCountry: business.country || "US"
      };
    }
    if (business.latitude && business.longitude) {
      businessSchema.geo = {
        "@type": "GeoCoordinates",
        latitude: business.latitude,
        longitude: business.longitude
      };
    }
    if (business.hours) {
      businessSchema.openingHours = business.hours;
    }
    if (business.priceRange) {
      businessSchema.priceRange = business.priceRange;
    }
    if (business.rating && business.reviewCount) {
      businessSchema.aggregateRating = {
        "@type": "AggregateRating",
        ratingValue: business.rating,
        reviewCount: business.reviewCount
      };
    }
    if (business.sameAs) {
      businessSchema.sameAs = business.sameAs;
    }
    schemaMarkup.push(businessSchema);
  }
  return renderTemplate`<!-- Basic Meta Tags --><title>${pageTitle}</title><meta name="description"${addAttribute(pageDescription, "content")}><link rel="canonical"${addAttribute(canonical, "href")}>${noindex && renderTemplate`<meta name="robots" content="noindex, nofollow">`}<!-- Open Graph / Facebook --><meta property="og:type"${addAttribute(article ? "article" : "website", "content")}><meta property="og:title"${addAttribute(pageTitle, "content")}><meta property="og:description"${addAttribute(pageDescription, "content")}><meta property="og:image"${addAttribute(pageImage, "content")}><meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:site_name"${addAttribute(SITE.name, "content")}><meta property="og:locale" content="en_US">${article && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`<meta property="article:author"${addAttribute(article.author, "content")}><meta property="article:published_time"${addAttribute(article.publishDate, "content")}>${article.modifiedDate && renderTemplate`<meta property="article:modified_time"${addAttribute(article.modifiedDate, "content")}>`}` })}`}<!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(pageTitle, "content")}><meta name="twitter:description"${addAttribute(pageDescription, "content")}><meta name="twitter:image"${addAttribute(pageImage, "content")}>${renderTemplate`<meta name="twitter:site"${addAttribute(SITE.twitterHandle, "content")}>`}<!-- Additional SEO Tags --><meta name="keywords"${addAttribute(SEO_DEFAULTS.keywords.join(", "), "content")}><meta name="author"${addAttribute(SITE.author, "content")}><meta name="language"${addAttribute(SITE.locale, "content")}><meta name="revisit-after" content="7 days"><!-- Favicon --><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><!-- RSS Feed --><link rel="alternate" type="application/rss+xml"${addAttribute(SITE.name, "title")} href="/rss.xml"><!-- Sitemap --><link rel="sitemap" href="/sitemap-index.xml"><!-- Schema.org JSON-LD -->${schemaMarkup.map((schema) => renderTemplate(_a || (_a = __template(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify(schema))))}`;
}, "/workspace/CityBoost-Astro/src/components/seo/SEOHead.astro", void 0);

const $$Astro$2 = createAstro("https://cityboost-astro.pages.dev");
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Header;
  const { currentPath = "" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<header class="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md"> <div class="container-custom"> <div class="flex h-16 items-center justify-between"> <!-- Logo --> <div class="flex items-center"> <a href="/" class="flex items-center space-x-2"> <div class="h-8 w-8 rounded-lg bg-gradient-to-br from-professional-500 to-professional-700 flex items-center justify-center"> <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"> <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"></path> </svg> </div> <span class="text-xl font-bold text-gray-900">CityBoost</span> </a> </div> <!-- Desktop Navigation --> <nav class="hidden md:flex items-center space-x-8"> ${NAVIGATION.main.map((item) => renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(`text-sm font-medium transition-colors hover:text-professional-600 ${currentPath === item.href ? "text-professional-600" : "text-gray-600"}`, "class")}> ${item.name} </a>`)} </nav> <!-- CTA Button --> <div class="hidden md:flex items-center space-x-4"> <a href="/contact" class="btn btn-primary">
Get Started
</a> </div> <!-- Mobile Menu Button --> <div class="md:hidden"> <button id="mobile-menu-button" class="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-professional-500" aria-controls="mobile-menu" aria-expanded="false"> <span class="sr-only">Open main menu</span> <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path> </svg> </button> </div> </div> </div> <!-- Mobile Menu --> <div class="md:hidden" id="mobile-menu" style="display: none;"> <div class="border-t border-gray-200 bg-white px-2 pb-3 pt-2 shadow-lg"> ${NAVIGATION.main.map((item) => renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(`block rounded-md px-3 py-2 text-base font-medium transition-colors ${currentPath === item.href ? "bg-professional-50 text-professional-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`, "class")}> ${item.name} </a>`)} <div class="mt-4 px-3"> <a href="/contact" class="btn btn-primary w-full">
Get Started
</a> </div> </div> </div> </header> `;
}, "/workspace/CityBoost-Astro/src/components/Header.astro", void 0);

function generateBreadcrumbSchema(items) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
  return JSON.stringify(schema);
}
function formatDate(dateString, options) {
  const date = new Date(dateString);
  const defaultOptions = {
    year: "numeric",
    month: "long",
    day: "numeric"
  };
  return date.toLocaleDateString("en-US", defaultOptions);
}
function formatPhoneNumber(phone) {
  const cleaned = phone.replace(/\D/g, "");
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}
function extractExcerpt(content, maxLength = 200) {
  const cleanContent = content.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  const words = cleanContent.split(" ");
  let excerpt = "";
  for (const word of words) {
    if ((excerpt + word).length > maxLength - 3) {
      break;
    }
    excerpt += (excerpt ? " " : "") + word;
  }
  return excerpt + "...";
}
function calculateReadingTime(content) {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

const $$Astro$1 = createAstro("https://cityboost-astro.pages.dev");
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Footer;
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const businessPhone = "(555) 123-4567";
  const businessEmail = "info@cityboost.com";
  return renderTemplate`${maybeRenderHead()}<footer class="bg-gray-50 border-t border-gray-200"> <div class="container-custom"> <div class="py-12"> <div class="grid grid-cols-1 gap-8 lg:grid-cols-4"> <!-- Company Info --> <div class="lg:col-span-1"> <div class="flex items-center space-x-2 mb-4"> <div class="h-8 w-8 rounded-lg bg-gradient-to-br from-professional-500 to-professional-700 flex items-center justify-center"> <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"> <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"></path> </svg> </div> <span class="text-xl font-bold text-gray-900">CityBoost</span> </div> <p class="text-gray-600 mb-4">
Professional local SEO website boilerplate with AI-powered content generation for modern businesses.
</p> <div class="space-y-2"> <div class="flex items-center text-sm text-gray-600"> <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path> </svg> <a${addAttribute(`tel:${businessPhone.replace(/\D/g, "")}`, "href")} class="hover:text-professional-600 transition-colors"> ${formatPhoneNumber(businessPhone)} </a> </div> <div class="flex items-center text-sm text-gray-600"> <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> <a${addAttribute(`mailto:${businessEmail}`, "href")} class="hover:text-professional-600 transition-colors"> ${businessEmail} </a> </div> </div> </div> <!-- Services --> <div> <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
Services
</h3> <ul class="space-y-3"> ${NAVIGATION.footer.services.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")} class="text-sm text-gray-600 hover:text-professional-600 transition-colors"> ${item.name} </a> </li>`)} </ul> </div> <!-- Locations --> <div> <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
Locations
</h3> <ul class="space-y-3"> ${NAVIGATION.footer.locations.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")} class="text-sm text-gray-600 hover:text-professional-600 transition-colors"> ${item.name} </a> </li>`)} </ul> </div> <!-- Legal --> <div> <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
Legal
</h3> <ul class="space-y-3"> ${NAVIGATION.footer.legal.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")} class="text-sm text-gray-600 hover:text-professional-600 transition-colors"> ${item.name} </a> </li>`)} </ul> <!-- Social Links --> <div class="mt-6"> <h4 class="text-sm font-semibold text-gray-900 mb-3">Follow Us</h4> <div class="flex space-x-3"> <a href="#" class="text-gray-400 hover:text-professional-600 transition-colors"> <span class="sr-only">Facebook</span> <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clip-rule="evenodd"></path> </svg> </a> <a href="#" class="text-gray-400 hover:text-professional-600 transition-colors"> <span class="sr-only">Twitter</span> <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84"></path> </svg> </a> <a href="#" class="text-gray-400 hover:text-professional-600 transition-colors"> <span class="sr-only">LinkedIn</span> <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clip-rule="evenodd"></path> </svg> </a> </div> </div> </div> </div> </div> <!-- Bottom Bar --> <div class="border-t border-gray-200 py-6"> <div class="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0"> <div class="flex items-center space-x-4 text-sm text-gray-500"> <p>&copy; ${currentYear} CityBoost. All rights reserved.</p> </div> <div class="flex items-center space-x-4 text-sm text-gray-500"> <span>Built with Astro & TailwindCSS</span> <span class="hidden md:inline">•</span> <span>Powered by AI</span> </div> </div> </div> </div> </footer>`;
}, "/workspace/CityBoost-Astro/src/components/Footer.astro", void 0);

const $$Astro = createAstro("https://cityboost-astro.pages.dev");
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const {
    title,
    description,
    image,
    article,
    service,
    business,
    noindex,
    canonicalUrl,
    theme = "professional-blue",
    class: className
  } = Astro2.props;
  const themeColors = getThemeColors(theme);
  const $$definedVars = defineStyleVars([themeColors]);
  return renderTemplate`<html lang="en" class="scroll-smooth" data-astro-cid-37fxchfa${addAttribute($$definedVars, "style")}> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="generator"${addAttribute(Astro2.generator, "content")}>${renderComponent($$result, "SEOHead", $$SEOHead, { "title": title, "description": description, "image": image, "article": article, "service": service, "business": business, "noindex": noindex, "canonicalUrl": canonicalUrl, "data-astro-cid-37fxchfa": true })}<!-- Theme Colors -->${renderHead()}</head> <body${addAttribute(`min-h-screen flex flex-col bg-background text-text ${className || ""}`, "class")} data-astro-cid-37fxchfa${addAttribute($$definedVars, "style")}> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-37fxchfa": true })} <main class="flex-grow" data-astro-cid-37fxchfa${addAttribute($$definedVars, "style")}> ${renderSlot($$result, $$slots["default"])} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-37fxchfa": true })} <!-- Scroll reveal script -->  </body> </html>`;
}, "/workspace/CityBoost-Astro/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout, $$Footer, $$Header, DEFAULT_BUSINESS, calculateReadingTime$1 as calculateReadingTime, calculateReadingTime as calculateReadingTime$1, extractExcerpt, formatDate$1 as formatDate, formatDate as formatDate$1, generateBreadcrumbSchema, generateLocalBusinessSchema };

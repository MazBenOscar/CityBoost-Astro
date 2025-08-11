import { createAstro, createComponent, maybeRenderHead, renderTemplate, addAttribute, renderComponent } from '../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { formatDate$1 as formatDate, calculateReadingTime$1 as calculateReadingTime, extractExcerpt, generateLocalBusinessSchema, DEFAULT_BUSINESS, $$BaseLayout } from '../chunks/1754932247215/BaseLayout.mjs';
import 'clsx';
/* empty css                                      */
import { $$BlogPipeline } from '../chunks/1754932247215/BlogPipeline.mjs';
export { renderers } from '../renderers.mjs';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                      */
import '../chunks/1754932247215/supabase.mjs';
import '@supabase/supabase-js';
/* empty css                                      */
import 'react';
import 'react-dom/server';

const $$Astro$4 = createAstro("https://cityboost-astro.pages.dev");
const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Hero;
  const { businessData } = Astro2.props;
  businessData?.name || "CityBoost";
  const location = businessData?.primaryLocation || "Your City";
  const description = businessData?.description || "We provide exceptional services to help your business grow and succeed.";
  return renderTemplate`${maybeRenderHead()}<section class="relative overflow-hidden bg-gradient-to-br from-professional-50 via-white to-professional-100 py-20 lg:py-28" data-astro-cid-anhloy43> <!-- Background Pattern --> <div class="absolute inset-0 opacity-5" data-astro-cid-anhloy43> <svg class="h-full w-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" data-astro-cid-anhloy43> <defs data-astro-cid-anhloy43> <pattern id="hero-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" data-astro-cid-anhloy43> <rect width="1" height="20" fill="currentColor" data-astro-cid-anhloy43></rect> <rect width="20" height="1" fill="currentColor" data-astro-cid-anhloy43></rect> </pattern> </defs> <rect width="100" height="100" fill="url(#hero-pattern)" data-astro-cid-anhloy43></rect> </svg> </div> <div class="container-custom relative" data-astro-cid-anhloy43> <div class="mx-auto max-w-4xl text-center" data-astro-cid-anhloy43> <!-- Main Heading --> <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl animate-fade-in-up" data-astro-cid-anhloy43> <span class="gradient-text" data-astro-cid-anhloy43>Professional</span> <br data-astro-cid-anhloy43>Local SEO Services
<br data-astro-cid-anhloy43>in <span class="text-professional-600" data-astro-cid-anhloy43>${location}</span> </h1> <!-- Description --> <p class="mt-6 text-lg leading-8 text-gray-600 animate-fade-in-up" style="animation-delay: 0.2s;" data-astro-cid-anhloy43> ${description} Our AI-powered approach delivers measurable results 
        and helps you dominate your local market.
</p> <!-- CTA Buttons --> <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style="animation-delay: 0.4s;" data-astro-cid-anhloy43> <a href="/contact" class="btn btn-primary btn-lg px-8 py-4 text-base" data-astro-cid-anhloy43>
Get Free Consultation
<svg class="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-anhloy43> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-astro-cid-anhloy43></path> </svg> </a> <a href="/services" class="btn btn-outline btn-lg px-8 py-4 text-base" data-astro-cid-anhloy43>
View Our Services
</a> </div> <!-- Trust Indicators --> <div class="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 animate-fade-in-up" style="animation-delay: 0.6s;" data-astro-cid-anhloy43> <div class="text-center" data-astro-cid-anhloy43> <div class="text-2xl font-bold text-professional-600" data-astro-cid-anhloy43>500+</div> <div class="text-sm text-gray-600" data-astro-cid-anhloy43>Happy Clients</div> </div> <div class="text-center" data-astro-cid-anhloy43> <div class="text-2xl font-bold text-professional-600" data-astro-cid-anhloy43>98%</div> <div class="text-sm text-gray-600" data-astro-cid-anhloy43>Success Rate</div> </div> <div class="text-center" data-astro-cid-anhloy43> <div class="text-2xl font-bold text-professional-600" data-astro-cid-anhloy43>5+</div> <div class="text-sm text-gray-600" data-astro-cid-anhloy43>Years Experience</div> </div> <div class="text-center" data-astro-cid-anhloy43> <div class="text-2xl font-bold text-professional-600" data-astro-cid-anhloy43>24/7</div> <div class="text-sm text-gray-600" data-astro-cid-anhloy43>Support</div> </div> </div> </div> </div> <!-- Floating Elements --> <div class="absolute left-4 top-20 h-16 w-16 rounded-full bg-professional-200 opacity-20 animate-bounce-subtle" data-astro-cid-anhloy43></div> <div class="absolute right-8 top-40 h-12 w-12 rounded-full bg-professional-300 opacity-30 animate-pulse-slow" data-astro-cid-anhloy43></div> <div class="absolute bottom-20 left-1/4 h-8 w-8 rounded-full bg-professional-400 opacity-25 animate-bounce-subtle" style="animation-delay: 1s;" data-astro-cid-anhloy43></div> </section> `;
}, "/workspace/CityBoost-Astro/src/components/sections/Hero.astro", void 0);

const $$Astro$3 = createAstro("https://cityboost-astro.pages.dev");
const $$Services = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Services;
  const { services = [] } = Astro2.props;
  const defaultServices = [
    {
      id: "1",
      name: "Local SEO Optimization",
      slug: "local-seo",
      shortDescription: "Dominate local search results and attract more customers in your area.",
      features: ["Google My Business optimization", "Local citation building", "Review management", "Local keyword targeting"],
      priceRange: "$500-2000/month"
    },
    {
      id: "2",
      name: "Website Design & Development",
      slug: "web-design",
      shortDescription: "Professional, mobile-responsive websites that convert visitors into customers.",
      features: ["Custom responsive design", "SEO-friendly structure", "Fast loading speeds", "Content management system"],
      priceRange: "$2000-8000"
    },
    {
      id: "3",
      name: "Content Marketing",
      slug: "content-marketing",
      shortDescription: "AI-powered content creation that drives traffic and builds authority.",
      features: ["Blog content creation", "SEO content optimization", "Social media content", "Email marketing campaigns"],
      priceRange: "$800-3000/month"
    },
    {
      id: "4",
      name: "Digital Advertising",
      slug: "digital-advertising",
      shortDescription: "Targeted ad campaigns that maximize your ROI and drive qualified leads.",
      features: ["Google Ads management", "Facebook advertising", "Landing page optimization", "Conversion tracking"],
      priceRange: "$1000-5000/month"
    }
  ];
  const displayServices = services.length > 0 ? services : defaultServices;
  return renderTemplate`${maybeRenderHead()}<section class="section-padding bg-white"> <div class="container-custom"> <!-- Section Header --> <div class="mx-auto max-w-2xl text-center mb-16"> <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
Our <span class="gradient-text">Professional Services</span> </h2> <p class="mt-6 text-lg leading-8 text-gray-600">
We offer comprehensive digital marketing solutions designed to help your business 
        grow and succeed in the digital landscape.
</p> </div> <!-- Services Grid --> <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-2"> ${displayServices.slice(0, 4).map((service, index) => renderTemplate`<div class="card group hover:shadow-xl transition-all duration-300 animate-fade-in-up"${addAttribute(`animation-delay: ${index * 0.1}s;`, "style")}> <!-- Service Icon --> <div class="mb-6"> <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-professional-100 text-professional-600 group-hover:bg-professional-600 group-hover:text-white transition-colors duration-300"> ${index === 0 && renderTemplate`<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path> </svg>`} ${index === 1 && renderTemplate`<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg>`} ${index === 2 && renderTemplate`<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path> </svg>`} ${index === 3 && renderTemplate`<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path> </svg>`} </div> </div> <!-- Service Content --> <div class="space-y-4"> <h3 class="text-xl font-semibold text-gray-900 group-hover:text-professional-600 transition-colors duration-300"> ${service.name} </h3> <p class="text-gray-600 leading-relaxed"> ${service.shortDescription || service.description} </p> <!-- Features List --> ${service.features && service.features.length > 0 && renderTemplate`<ul class="space-y-2"> ${service.features.slice(0, 4).map((feature) => renderTemplate`<li class="flex items-center text-sm text-gray-600"> <svg class="mr-2 h-4 w-4 text-professional-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path> </svg> ${feature} </li>`)} </ul>`} <!-- Price Range --> ${service.priceRange && renderTemplate`<div class="text-sm font-medium text-professional-600">
Starting at ${service.priceRange} </div>`} </div> <!-- CTA Button --> <div class="mt-6 pt-6 border-t border-gray-100"> <a${addAttribute(`/services/${service.slug}`, "href")} class="inline-flex items-center text-professional-600 font-medium hover:text-professional-700 transition-colors duration-300">
Learn More
<svg class="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path> </svg> </a> </div> </div>`)} </div> <!-- View All Services CTA --> <div class="mt-12 text-center"> <a href="/services" class="btn btn-outline btn-lg">
View All Services
</a> </div> </div> </section>`;
}, "/workspace/CityBoost-Astro/src/components/sections/Services.astro", void 0);

const $$Astro$2 = createAstro("https://cityboost-astro.pages.dev");
const $$BlogPreview = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$BlogPreview;
  const { posts = [] } = Astro2.props;
  const defaultPosts = [
    {
      id: "1",
      title: "The Ultimate Guide to Local SEO in 2025",
      slug: "ultimate-guide-local-seo-2025",
      excerpt: "Discover the latest strategies and techniques to dominate local search results and attract more customers to your business.",
      featuredImageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
      publishDate: "2025-01-15T10:00:00Z",
      keywords: ["local SEO", "search engine optimization", "Google My Business"],
      content: "This is sample content for the blog post. Local SEO continues to evolve..."
    },
    {
      id: "2",
      title: "How AI is Transforming Content Marketing",
      slug: "ai-transforming-content-marketing",
      excerpt: "Learn how artificial intelligence is revolutionizing content creation and how your business can leverage these tools.",
      featuredImageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop&crop=center",
      publishDate: "2025-01-10T14:30:00Z",
      keywords: ["AI content", "content marketing", "artificial intelligence"],
      content: "Sample content about AI in content marketing..."
    },
    {
      id: "3",
      title: "10 Website Design Trends That Convert",
      slug: "website-design-trends-convert",
      excerpt: "Explore the latest web design trends that not only look great but also drive conversions and improve user experience.",
      featuredImageUrl: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop&crop=center",
      publishDate: "2025-01-05T09:15:00Z",
      keywords: ["web design", "conversion optimization", "UX design"],
      content: "Sample content about web design trends..."
    }
  ];
  const displayPosts = posts.length > 0 ? posts : defaultPosts;
  return renderTemplate`${maybeRenderHead()}<section class="section-padding bg-white" data-astro-cid-65veb55m> <div class="container-custom" data-astro-cid-65veb55m> <!-- Section Header --> <div class="mx-auto max-w-2xl text-center mb-16" data-astro-cid-65veb55m> <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl" data-astro-cid-65veb55m>
Latest from Our <span class="gradient-text" data-astro-cid-65veb55m>Blog</span> </h2> <p class="mt-6 text-lg leading-8 text-gray-600" data-astro-cid-65veb55m>
Stay updated with the latest trends, tips, and insights in digital marketing, 
        SEO, and business growth strategies.
</p> </div> <!-- Blog Grid --> <div class="grid gap-8 lg:grid-cols-3" data-astro-cid-65veb55m> ${displayPosts.slice(0, 3).map((post, index) => renderTemplate`<article class="card group hover:shadow-xl transition-all duration-300 overflow-hidden animate-fade-in-up"${addAttribute(`animation-delay: ${index * 0.1}s;`, "style")} data-astro-cid-65veb55m> <!-- Featured Image --> <div class="aspect-video mb-6 overflow-hidden rounded-lg" data-astro-cid-65veb55m> <img${addAttribute(post.featuredImageUrl || `https://images.unsplash.com/photo-${15e8 + index}?w=600&h=400&fit=crop&crop=center`, "src")}${addAttribute(post.title, "alt")} class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" data-astro-cid-65veb55m> </div> <!-- Post Content --> <div class="space-y-4" data-astro-cid-65veb55m> <!-- Meta Information --> <div class="flex items-center space-x-4 text-sm text-gray-500" data-astro-cid-65veb55m> <time${addAttribute(post.publishDate, "datetime")} data-astro-cid-65veb55m> ${formatDate(post.publishDate || (/* @__PURE__ */ new Date()).toISOString())} </time> <span data-astro-cid-65veb55m>•</span> <span data-astro-cid-65veb55m>${calculateReadingTime(post.content || post.excerpt || "")} min read</span> </div> <!-- Title --> <h3 class="text-xl font-semibold text-gray-900 group-hover:text-professional-600 transition-colors duration-300 line-clamp-2" data-astro-cid-65veb55m> <a${addAttribute(`/blog/${post.slug}`, "href")} class="hover:underline" data-astro-cid-65veb55m> ${post.title} </a> </h3> <!-- Excerpt --> <p class="text-gray-600 leading-relaxed line-clamp-3" data-astro-cid-65veb55m> ${post.excerpt || extractExcerpt(post.content || "", 150)} </p> <!-- Keywords/Tags --> ${post.keywords && post.keywords.length > 0 && renderTemplate`<div class="flex flex-wrap gap-2" data-astro-cid-65veb55m> ${post.keywords.slice(0, 3).map((keyword) => renderTemplate`<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-professional-100 text-professional-800" data-astro-cid-65veb55m> ${keyword} </span>`)} </div>`} <!-- Read More Link --> <div class="pt-4" data-astro-cid-65veb55m> <a${addAttribute(`/blog/${post.slug}`, "href")} class="inline-flex items-center text-professional-600 font-medium hover:text-professional-700 transition-colors duration-300" data-astro-cid-65veb55m>
Read Full Article
<svg class="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-65veb55m> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-astro-cid-65veb55m></path> </svg> </a> </div> </div> </article>`)} </div> <!-- View All Posts CTA --> <div class="mt-12 text-center" data-astro-cid-65veb55m> <a href="/blog" class="btn btn-outline btn-lg" data-astro-cid-65veb55m>
View All Blog Posts
</a> </div> </div> </section> `;
}, "/workspace/CityBoost-Astro/src/components/sections/BlogPreview.astro", void 0);

const $$Astro$1 = createAstro("https://cityboost-astro.pages.dev");
const $$Locations = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Locations;
  const { locations = [] } = Astro2.props;
  const defaultLocations = [
    {
      id: "1",
      city: "New York",
      state: "NY",
      slug: "new-york",
      population: 84e5,
      serviceRadius: 50
    },
    {
      id: "2",
      city: "Los Angeles",
      state: "CA",
      slug: "los-angeles",
      population: 4e6,
      serviceRadius: 75
    },
    {
      id: "3",
      city: "Chicago",
      state: "IL",
      slug: "chicago",
      population: 27e5,
      serviceRadius: 60
    },
    {
      id: "4",
      city: "Houston",
      state: "TX",
      slug: "houston",
      population: 23e5,
      serviceRadius: 80
    },
    {
      id: "5",
      city: "Phoenix",
      state: "AZ",
      slug: "phoenix",
      population: 17e5,
      serviceRadius: 70
    },
    {
      id: "6",
      city: "Philadelphia",
      state: "PA",
      slug: "philadelphia",
      population: 16e5,
      serviceRadius: 45
    }
  ];
  const displayLocations = locations.length > 0 ? locations : defaultLocations;
  return renderTemplate`${maybeRenderHead()}<section class="section-padding bg-gray-50"> <div class="container-custom"> <!-- Section Header --> <div class="mx-auto max-w-2xl text-center mb-16"> <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"> <span class="gradient-text">Service Areas</span> We Cover
</h2> <p class="mt-6 text-lg leading-8 text-gray-600">
We proudly serve businesses across multiple cities, providing local SEO 
        and digital marketing services tailored to each market.
</p> </div> <!-- Locations Grid --> <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"> ${displayLocations.slice(0, 6).map((location, index) => renderTemplate`<div class="card group cursor-pointer hover:shadow-xl transition-all duration-300 animate-fade-in-up"${addAttribute(`animation-delay: ${index * 0.1}s;`, "style")}> <!-- Location Header --> <div class="flex items-center justify-between mb-4"> <div class="flex items-center space-x-3"> <div class="h-10 w-10 rounded-full bg-gradient-to-br from-professional-500 to-professional-700 flex items-center justify-center text-white font-semibold text-sm"> ${location.city.charAt(0)}${location.state.charAt(0)} </div> <div> <h3 class="text-lg font-semibold text-gray-900 group-hover:text-professional-600 transition-colors duration-300"> ${location.city} </h3> <p class="text-sm text-gray-500">${location.state}</p> </div> </div> <!-- Location Pin Icon --> <div class="text-professional-400 group-hover:text-professional-600 transition-colors duration-300"> <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path> </svg> </div> </div> <!-- Location Stats --> <div class="grid grid-cols-2 gap-4 mb-4"> ${location.population && renderTemplate`<div class="text-center"> <div class="text-lg font-semibold text-professional-600"> ${(location.population / 1e6).toFixed(1)}M
</div> <div class="text-xs text-gray-500">Population</div> </div>`} ${location.serviceRadius && renderTemplate`<div class="text-center"> <div class="text-lg font-semibold text-professional-600"> ${location.serviceRadius}mi
</div> <div class="text-xs text-gray-500">Service Radius</div> </div>`} </div> <!-- Services Available --> <div class="space-y-2 mb-4"> <div class="flex items-center text-sm text-gray-600"> <svg class="mr-2 h-4 w-4 text-professional-600" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path> </svg>
Local SEO Services
</div> <div class="flex items-center text-sm text-gray-600"> <svg class="mr-2 h-4 w-4 text-professional-600" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path> </svg>
Website Design
</div> <div class="flex items-center text-sm text-gray-600"> <svg class="mr-2 h-4 w-4 text-professional-600" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path> </svg>
Digital Marketing
</div> </div> <!-- CTA --> <div class="pt-4 border-t border-gray-100"> <a${addAttribute(`/locations/${location.slug}`, "href")} class="inline-flex items-center text-professional-600 font-medium hover:text-professional-700 transition-colors duration-300">
View ${location.city} Services
<svg class="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path> </svg> </a> </div> </div>`)} </div> <!-- View All Locations CTA --> <div class="mt-12 text-center"> <a href="/locations" class="btn btn-outline btn-lg">
View All Locations
</a> </div> </div> </section>`;
}, "/workspace/CityBoost-Astro/src/components/sections/Locations.astro", void 0);

const $$Testimonials = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="section-padding bg-gradient-to-br from-professional-50 to-professional-100"> <div class="container-custom"> <!-- Section Header --> <div class="mx-auto max-w-2xl text-center mb-16"> <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
What Our <span class="gradient-text">Clients Say</span> </h2> <p class="mt-6 text-lg leading-8 text-gray-600">
Don't just take our word for it. Here's what our satisfied clients 
        have to say about our services and results.
</p> </div> <!-- Testimonials Grid --> <div class="grid gap-8 lg:grid-cols-3"> <!-- Testimonial 1 --> <div class="glass-card p-8 animate-fade-in-up" style="animation-delay: 0.1s;"> <div class="mb-6"> <div class="flex text-professional-400"> ${Array.from({ length: 5 }).map((_, i) => renderTemplate`<svg${addAttribute(i, "key")} class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path> </svg>`)} </div> </div> <blockquote class="text-gray-700 mb-6 leading-relaxed">
"CityBoost transformed our online presence completely. Our local search rankings improved dramatically, and we've seen a 300% increase in qualified leads. Their AI-powered approach is truly impressive."
</blockquote> <div class="flex items-center"> <div class="h-12 w-12 rounded-full bg-gradient-to-br from-professional-400 to-professional-600 flex items-center justify-center text-white font-semibold">
SM
</div> <div class="ml-4"> <div class="font-semibold text-gray-900">Sarah Martinez</div> <div class="text-sm text-gray-600">Owner, Martinez Law Firm</div> </div> </div> </div> <!-- Testimonial 2 --> <div class="glass-card p-8 animate-fade-in-up" style="animation-delay: 0.2s;"> <div class="mb-6"> <div class="flex text-professional-400"> ${Array.from({ length: 5 }).map((_, i) => renderTemplate`<svg${addAttribute(i, "key")} class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path> </svg>`)} </div> </div> <blockquote class="text-gray-700 mb-6 leading-relaxed">
"The content generation system is incredible. They created dozens of high-quality blog posts that perfectly match our brand voice and target our ideal customers. ROI has been outstanding."
</blockquote> <div class="flex items-center"> <div class="h-12 w-12 rounded-full bg-gradient-to-br from-professional-400 to-professional-600 flex items-center justify-center text-white font-semibold">
DJ
</div> <div class="ml-4"> <div class="font-semibold text-gray-900">David Johnson</div> <div class="text-sm text-gray-600">CEO, TechStart Solutions</div> </div> </div> </div> <!-- Testimonial 3 --> <div class="glass-card p-8 animate-fade-in-up" style="animation-delay: 0.3s;"> <div class="mb-6"> <div class="flex text-professional-400"> ${Array.from({ length: 5 }).map((_, i) => renderTemplate`<svg${addAttribute(i, "key")} class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"> <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path> </svg>`)} </div> </div> <blockquote class="text-gray-700 mb-6 leading-relaxed">
"Professional, results-driven, and innovative. CityBoost didn't just build us a website – they built us a complete digital marketing machine. Highly recommend!"
</blockquote> <div class="flex items-center"> <div class="h-12 w-12 rounded-full bg-gradient-to-br from-professional-400 to-professional-600 flex items-center justify-center text-white font-semibold">
EM
</div> <div class="ml-4"> <div class="font-semibold text-gray-900">Emily Rodriguez</div> <div class="text-sm text-gray-600">Marketing Director, GreenLeaf Co.</div> </div> </div> </div> </div> <!-- Stats Section --> <div class="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 text-center"> <div class="animate-fade-in-up" style="animation-delay: 0.4s;"> <div class="text-3xl font-bold text-professional-600">500+</div> <div class="text-sm text-gray-600 mt-1">Happy Clients</div> </div> <div class="animate-fade-in-up" style="animation-delay: 0.5s;"> <div class="text-3xl font-bold text-professional-600">98%</div> <div class="text-sm text-gray-600 mt-1">Success Rate</div> </div> <div class="animate-fade-in-up" style="animation-delay: 0.6s;"> <div class="text-3xl font-bold text-professional-600">250%</div> <div class="text-sm text-gray-600 mt-1">Avg. Lead Increase</div> </div> <div class="animate-fade-in-up" style="animation-delay: 0.7s;"> <div class="text-3xl font-bold text-professional-600">24/7</div> <div class="text-sm text-gray-600 mt-1">Support Available</div> </div> </div> </div> </section>`;
}, "/workspace/CityBoost-Astro/src/components/sections/Testimonials.astro", void 0);

const $$Astro = createAstro("https://cityboost-astro.pages.dev");
const $$CTA = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$CTA;
  const { businessData } = Astro2.props;
  businessData?.name || "CityBoost";
  const phone = businessData?.phone || "(555) 123-4567";
  const email = businessData?.email || "info@cityboost.com";
  return renderTemplate`${maybeRenderHead()}<section class="section-padding bg-gradient-to-r from-professional-600 via-professional-700 to-professional-800 text-white relative overflow-hidden"> <!-- Background Pattern --> <div class="absolute inset-0 opacity-10"> <svg class="h-full w-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"> <defs> <pattern id="cta-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"> <circle cx="10" cy="10" r="1" fill="currentColor"></circle> </pattern> </defs> <rect width="100" height="100" fill="url(#cta-pattern)"></rect> </svg> </div> <div class="container-custom relative"> <div class="mx-auto max-w-4xl text-center"> <!-- Main CTA Content --> <div class="animate-fade-in-up"> <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
Ready to Dominate Your Local Market?
</h2> <p class="mt-6 text-lg leading-8 text-professional-100">
Get a free consultation and discover how our AI-powered SEO strategies 
          can transform your business and generate more qualified leads.
</p> </div> <!-- CTA Buttons --> <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style="animation-delay: 0.2s;"> <a href="/contact" class="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-professional-600 shadow-lg hover:bg-gray-50 hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-professional-600"> <svg class="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path> </svg>
Get Free Consultation
</a> <a${addAttribute(`tel:${phone.replace(/\D/g, "")}`, "href")} class="inline-flex items-center justify-center rounded-lg border-2 border-white px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-professional-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-professional-600"> <svg class="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path> </svg> ${phone} </a> </div> <!-- Trust Elements --> <div class="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 animate-fade-in-up" style="animation-delay: 0.4s;"> <div class="flex flex-col items-center"> <div class="mb-3 rounded-full bg-professional-500 p-3"> <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path> </svg> </div> <div class="font-semibold">Lightning Fast Results</div> <div class="text-sm text-professional-100">See improvements in 30-60 days</div> </div> <div class="flex flex-col items-center"> <div class="mb-3 rounded-full bg-professional-500 p-3"> <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg> </div> <div class="font-semibold">Guaranteed Results</div> <div class="text-sm text-professional-100">Or your money back</div> </div> <div class="flex flex-col items-center"> <div class="mb-3 rounded-full bg-professional-500 p-3"> <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75A9.75 9.75 0 0012 2.25zm.75 5.25a.75.75 0 00-1.5 0v6.75H10.5" stroke="black" fill="none"></path> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275"></path> </svg> </div> <div class="font-semibold">Expert Support</div> <div class="text-sm text-professional-100">Dedicated account manager</div> </div> </div> <!-- Contact Info --> <div class="mt-12 p-6 rounded-2xl bg-professional-500/20 backdrop-blur-sm border border-professional-400/20 animate-fade-in-up" style="animation-delay: 0.6s;"> <div class="text-sm text-professional-100 mb-2">Have questions? We're here to help!</div> <div class="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm"> <a${addAttribute(`mailto:${email}`, "href")} class="flex items-center hover:text-white transition-colors"> <svg class="mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> ${email} </a> <span class="hidden sm:inline text-professional-300">•</span> <span class="flex items-center"> <svg class="mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg>
Response within 1 hour
</span> </div> </div> </div> </div> <!-- Decorative Elements --> <div class="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-professional-500 opacity-10 animate-bounce-subtle"></div> <div class="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-professional-400 opacity-10 animate-pulse-slow"></div> </section>`;
}, "/workspace/CityBoost-Astro/src/components/sections/CTA.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  generateLocalBusinessSchema();
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Professional Local SEO Services", "description": "Boost your local business visibility with AI-powered SEO strategies. Professional local search optimization to drive more customers to your business.", "business": {
    name: DEFAULT_BUSINESS.name,
    description: DEFAULT_BUSINESS.description,
    phone: DEFAULT_BUSINESS.phone,
    email: DEFAULT_BUSINESS.email,
    address: DEFAULT_BUSINESS.address,
    city: DEFAULT_BUSINESS.primaryLocation.split(",")[0],
    state: DEFAULT_BUSINESS.primaryLocation.split(",")[1]?.trim(),
    country: "US",
    hours: Object.entries(DEFAULT_BUSINESS.hours).map(
      ([day, hours]) => `${day.charAt(0).toUpperCase() + day.slice(1)} ${hours}`
    ),
    priceRange: "$$",
    sameAs: [
      "https://facebook.com/yourbusiness",
      "https://twitter.com/yourbusiness",
      "https://linkedin.com/company/yourbusiness"
    ]
  }, "theme": "professional-blue" }, { "default": ($$result2) => renderTemplate`  ${renderComponent($$result2, "Hero", $$Hero, {})}  ${renderComponent($$result2, "Services", $$Services, {})}  ${maybeRenderHead()}<section class="py-16 bg-gradient-to-br from-gray-50 to-blue-50"> <div class="container mx-auto px-4"> <div class="text-center mb-12"> <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
AI-Powered Content Pipeline
</h2> <p class="text-lg text-gray-600 max-w-3xl mx-auto">
See our advanced AI content generation system in action. From research to publication,
          everything is automated for maximum efficiency and quality.
</p> </div> <div class="max-w-6xl mx-auto"> ${renderComponent($$result2, "BlogPipeline", $$BlogPipeline, {})} </div> <!-- Feature Highlights --> <div class="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> <div class="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"> <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg> </div> <h3 class="font-semibold text-gray-900 mb-2">Smart Research</h3> <p class="text-sm text-gray-600">AI-powered research using Perplexity API for comprehensive, citation-rich content.</p> </div> <div class="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"> <div class="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-semibold text-gray-900 mb-2">Expert Writing</h3> <p class="text-sm text-gray-600">Claude AI generates high-quality, SEO-optimized content tailored to your audience.</p> </div> <div class="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"> <div class="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-semibold text-gray-900 mb-2">Visual Content</h3> <p class="text-sm text-gray-600">Automated image generation with Runware API creates perfect visuals for every post.</p> </div> <div class="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"> <div class="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-semibold text-gray-900 mb-2">SEO Optimization</h3> <p class="text-sm text-gray-600">DataForSEO integration ensures perfect keyword targeting and competitive analysis.</p> </div> </div> </div> </section>  ${renderComponent($$result2, "BlogPreview", $$BlogPreview, {})}  ${renderComponent($$result2, "Locations", $$Locations, {})}  ${renderComponent($$result2, "Testimonials", $$Testimonials, {})}  ${renderComponent($$result2, "CTA", $$CTA, {})} ` })}`;
}, "/workspace/CityBoost-Astro/src/pages/index.astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

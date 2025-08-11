import { createAstro, createComponent, renderComponent, renderTemplate, maybeRenderHead, addAttribute } from '../../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { DEFAULT_BUSINESS, $$BaseLayout } from '../../chunks/1754932247215/BaseLayout.mjs';
export { renderers } from '../../renderers.mjs';
import 'clsx';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                         */
import 'react';
import 'react-dom/server';

const $$Astro = createAstro("https://cityboost-astro.pages.dev");
async function getStaticPaths() {
  const locations = [
    {
      slug: "new-york",
      params: { city: "new-york" },
      props: {
        location: {
          id: "1",
          city: "New York",
          state: "NY",
          slug: "new-york",
          description: "Professional SEO services in New York City. We help local businesses dominate search results and attract more customers.",
          serviceAreas: ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"],
          population: 8336817,
          keyIndustries: ["Finance", "Technology", "Real Estate", "Tourism"]
        }
      }
    },
    {
      slug: "los-angeles",
      params: { city: "los-angeles" },
      props: {
        location: {
          id: "2",
          city: "Los Angeles",
          state: "CA",
          slug: "los-angeles",
          description: "Local SEO services in Los Angeles. Boost your business visibility in the competitive LA market.",
          serviceAreas: ["Hollywood", "Beverly Hills", "Santa Monica", "Downtown LA"],
          population: 3898747,
          keyIndustries: ["Entertainment", "Technology", "Aerospace", "Fashion"]
        }
      }
    },
    {
      slug: "chicago",
      params: { city: "chicago" },
      props: {
        location: {
          id: "3",
          city: "Chicago",
          state: "IL",
          slug: "chicago",
          description: "Chicago SEO services to help your business stand out in the Windy City.",
          serviceAreas: ["Loop", "Lincoln Park", "Wicker Park", "River North"],
          population: 2693976,
          keyIndustries: ["Finance", "Manufacturing", "Technology", "Transportation"]
        }
      }
    },
    {
      slug: "houston",
      params: { city: "houston" },
      props: {
        location: {
          id: "4",
          city: "Houston",
          state: "TX",
          slug: "houston",
          description: "Houston local SEO services for businesses in the Space City.",
          serviceAreas: ["Downtown", "Galleria", "Medical Center", "The Heights"],
          population: 2320268,
          keyIndustries: ["Energy", "Aerospace", "Healthcare", "Technology"]
        }
      }
    }
  ];
  return locations;
}
const $$city = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$city;
  const { location } = Astro2.props;
  const { city } = Astro2.params;
  const businessSchema = {
    name: `${DEFAULT_BUSINESS.name} - ${location.city}`,
    description: location.description,
    phone: DEFAULT_BUSINESS.phone,
    email: DEFAULT_BUSINESS.email,
    address: `123 Business St, ${location.city}, ${location.state} 12345`,
    city: location.city,
    state: location.state,
    country: "US",
    hours: Object.entries(DEFAULT_BUSINESS.hours).map(
      ([day, hours]) => `${day.charAt(0).toUpperCase() + day.slice(1)} ${hours}`
    ),
    priceRange: "$$"
  };
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": `Local SEO Services in ${location.city}, ${location.state}`, "description": location.description, "business": businessSchema, "theme": "local-green" }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="bg-gradient-to-br from-green-50 to-emerald-100 py-16"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
Local SEO Services in ${location.city}, ${location.state} </h1> <p class="text-xl text-gray-600 mb-8 leading-relaxed"> ${location.description} </p> <div class="flex flex-wrap justify-center gap-6 text-sm"> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-green-600">${location.population.toLocaleString()}</span> <span class="text-gray-600 ml-1">Population</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-blue-600">${location.serviceAreas.length}</span> <span class="text-gray-600 ml-1">Service Areas</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-purple-600">${location.keyIndustries.length}</span> <span class="text-gray-600 ml-1">Key Industries</span> </div> </div> </div> </div> </section>  <section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
We Serve These ${location.city} Areas
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
Our local SEO services cover all major neighborhoods and districts in ${location.city}.
</p> </div> <div class="grid grid-cols-2 md:grid-cols-4 gap-4"> ${location.serviceAreas.map((area) => renderTemplate`<div class="bg-white border border-gray-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow"> <h3 class="font-semibold text-gray-900">${area}</h3> </div>`)} </div> </div> </div> </section>  <section class="py-16 bg-gray-50"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Industries We Serve in ${location.city} </h2> <p class="text-gray-600 max-w-2xl mx-auto">
We understand the unique needs of businesses in ${location.city}'s key industries.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> ${location.keyIndustries.map((industry) => renderTemplate`<div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow text-center"> <div class="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-semibold text-gray-900 mb-2">${industry}</h3> <p class="text-gray-600 text-sm">
Specialized SEO strategies for ${industry.toLowerCase()} businesses in ${location.city}.
</p> </div>`)} </div> </div> </div> </section>  <section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Our ${location.city} SEO Services
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
Comprehensive local SEO solutions tailored for ${location.city} businesses.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> <div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"> <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path> </svg> </div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Local Search Optimization</h3> <p class="text-gray-600 mb-4">
Optimize your business for local searches in ${location.city}. Dominate Google My Business and local pack results.
</p> </div> <div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"> <div class="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-4 4-4-4 4-4 .257-.257A6 6 0 1118 8zm-6-2a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"></path> </svg> </div> <h3 class="text-xl font-semibold text-gray-900 mb-3">${location.city} Citation Building</h3> <p class="text-gray-600 mb-4">
Build consistent citations across ${location.city} directories and local business listings to boost your local authority.
</p> </div> <div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"> <div class="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clip-rule="evenodd"></path> </svg> </div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Content Marketing</h3> <p class="text-gray-600 mb-4">
Create engaging, ${location.city}-focused content that attracts local customers and builds topical authority.
</p> </div> </div> </div> </div> </section>  <section class="py-16 bg-gradient-to-br from-green-600 to-emerald-600 text-white"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <h2 class="text-3xl md:text-4xl font-bold mb-6">
Ready to Dominate ${location.city} Search Results?
</h2> <p class="text-xl text-green-100 mb-8">
Get a free local SEO audit and see how we can help your ${location.city} business attract more customers.
</p> <div class="flex flex-col sm:flex-row gap-4 justify-center"> <a href="/contact" class="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors">
Get Free Audit
</a> <a${addAttribute(`tel:${DEFAULT_BUSINESS.phone}`, "href")} class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
Call ${DEFAULT_BUSINESS.phone} </a> </div> </div> </div> </section> ` })}`;
}, "/workspace/CityBoost-Astro/src/pages/locations/[city].astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/locations/[city].astro";
const $$url = "/locations/[city]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$city,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

import { createComponent, renderComponent, renderTemplate, maybeRenderHead, addAttribute } from '../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { $$BaseLayout, DEFAULT_BUSINESS } from '../chunks/1754932247215/BaseLayout.mjs';
export { renderers } from '../renderers.mjs';
import 'clsx';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                      */
import 'react';
import 'react-dom/server';

const $$Locations = createComponent(($$result, $$props, $$slots) => {
  const locations = [
    {
      id: "1",
      city: "New York",
      state: "NY",
      slug: "new-york",
      description: "Professional SEO services in New York City. We help local businesses dominate search results and attract more customers.",
      serviceAreas: ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"],
      population: 8336817,
      keyIndustries: ["Finance", "Technology", "Real Estate", "Tourism"]
    },
    {
      id: "2",
      city: "Los Angeles",
      state: "CA",
      slug: "los-angeles",
      description: "Local SEO services in Los Angeles. Boost your business visibility in the competitive LA market.",
      serviceAreas: ["Hollywood", "Beverly Hills", "Santa Monica", "Downtown LA"],
      population: 3898747,
      keyIndustries: ["Entertainment", "Technology", "Aerospace", "Fashion"]
    },
    {
      id: "3",
      city: "Chicago",
      state: "IL",
      slug: "chicago",
      description: "Chicago SEO services to help your business stand out in the Windy City.",
      serviceAreas: ["Loop", "Lincoln Park", "Wicker Park", "River North"],
      population: 2693976,
      keyIndustries: ["Finance", "Manufacturing", "Technology", "Transportation"]
    },
    {
      id: "4",
      city: "Houston",
      state: "TX",
      slug: "houston",
      description: "Houston local SEO services for businesses in the Space City.",
      serviceAreas: ["Downtown", "Galleria", "Medical Center", "The Heights"],
      population: 2320268,
      keyIndustries: ["Energy", "Aerospace", "Healthcare", "Technology"]
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Local SEO Services by Location", "description": "Find professional local SEO services in your city. We help businesses dominate local search results across major US markets.", "theme": "local-green" }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="bg-gradient-to-br from-green-50 to-emerald-100 py-16"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
Local SEO Services by Location
</h1> <p class="text-xl text-gray-600 mb-8 leading-relaxed">
We provide professional local SEO services across major US markets. 
          Find your city and discover how we can help your business dominate local search results.
</p> <div class="flex flex-wrap justify-center gap-6 text-sm"> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-green-600">${locations.length}</span> <span class="text-gray-600 ml-1">Markets</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-blue-600">50+</span> <span class="text-gray-600 ml-1">Service Areas</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-purple-600">Local</span> <span class="text-gray-600 ml-1">Expertise</span> </div> </div> </div> </div> </section>  <section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Choose Your Location
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
Select your city to learn about our specialized local SEO services and market expertise.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 gap-8"> ${locations.map((location) => renderTemplate`<div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"> <!-- Location Header --> <div class="bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white"> <div class="flex items-center justify-between"> <div> <h3 class="text-2xl font-bold">${location.city}, ${location.state}</h3> <p class="text-green-100 mt-1">${location.population.toLocaleString()} residents</p> </div> <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path> </svg> </div> </div> </div> <!-- Location Content --> <div class="p-6"> <p class="text-gray-600 mb-4 leading-relaxed">${location.description}</p> <!-- Service Areas --> <div class="mb-6"> <h4 class="font-semibold text-gray-900 mb-3">Service Areas</h4> <div class="flex flex-wrap gap-2"> ${location.serviceAreas.map((area) => renderTemplate`<span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"> ${area} </span>`)} </div> </div> <!-- Key Industries --> <div class="mb-6"> <h4 class="font-semibold text-gray-900 mb-3">Key Industries</h4> <div class="flex flex-wrap gap-2"> ${location.keyIndustries.map((industry) => renderTemplate`<span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"> ${industry} </span>`)} </div> </div> <!-- CTA --> <div class="flex items-center justify-between pt-4 border-t border-gray-200"> <div class="text-sm text-gray-500">
Local SEO experts ready to help
</div> <a${addAttribute(`/locations/${location.slug}`, "href")} class="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors group-hover:bg-green-700">
Learn More →
</a> </div> </div> </div>`)} </div> </div> </div> </section>  <section class="py-16 bg-gray-50"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Expanding Coverage Area
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
Don't see your city? We're rapidly expanding our local SEO services. Contact us to learn about coverage in your area.
</p> </div> <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center"> ${[
    "Phoenix",
    "Philadelphia",
    "San Antonio",
    "San Diego",
    "Dallas",
    "San Jose",
    "Austin",
    "Jacksonville",
    "Fort Worth",
    "Columbus",
    "Charlotte",
    "San Francisco",
    "Indianapolis",
    "Seattle",
    "Denver",
    "Washington DC",
    "Boston",
    "El Paso"
  ].map((city) => renderTemplate`<div class="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"> <h3 class="font-medium text-gray-900">${city}</h3> <p class="text-sm text-gray-500 mt-1">Coming Soon</p> </div>`)} </div> </div> </div> </section>  <section class="py-16 bg-gradient-to-br from-green-600 to-emerald-600 text-white"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <h2 class="text-3xl md:text-4xl font-bold mb-6">
Ready to Dominate Local Search?
</h2> <p class="text-xl text-green-100 mb-8">
Get a free local SEO audit and discover how we can help your business attract more customers in your market.
</p> <div class="flex flex-col sm:flex-row gap-4 justify-center"> <a href="/contact" class="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors">
Get Free Consultation
</a> <a${addAttribute(`tel:${DEFAULT_BUSINESS.phone}`, "href")} class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
Call ${DEFAULT_BUSINESS.phone} </a> </div> </div> </div> </section> ` })}`;
}, "/workspace/CityBoost-Astro/src/pages/locations.astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/locations.astro";
const $$url = "/locations";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Locations,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

import { createAstro, createComponent, renderComponent, renderTemplate, maybeRenderHead, addAttribute } from '../../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { $$BaseLayout, DEFAULT_BUSINESS } from '../../chunks/1754932247215/BaseLayout.mjs';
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
  const services = [
    {
      slug: "local-seo",
      params: { service: "local-seo" },
      props: {
        service: {
          id: "1",
          name: "Local SEO",
          slug: "local-seo",
          description: "Comprehensive local search engine optimization to help your business dominate local search results and attract more customers.",
          shortDescription: "Dominate local search results and attract more customers.",
          features: [
            "Google My Business optimization",
            "Local keyword research & targeting",
            "Citation building & NAP consistency",
            "Local link building",
            "Review management",
            "Local schema markup",
            "Google Maps optimization",
            "Local content creation"
          ],
          price: "$999-2499/month",
          category: "Local SEO"
        }
      }
    },
    {
      slug: "google-my-business",
      params: { service: "google-my-business" },
      props: {
        service: {
          id: "2",
          name: "Google My Business",
          slug: "google-my-business",
          description: "Complete Google My Business optimization and management to maximize your local visibility and customer engagement.",
          shortDescription: "Maximize your Google My Business presence.",
          features: [
            "Complete GMB profile optimization",
            "Regular post scheduling",
            "Review response management",
            "Photo and video optimization",
            "Q&A management",
            "Insights reporting",
            "Local keyword integration",
            "GMB messaging setup"
          ],
          price: "$499-999/month",
          category: "Local Marketing"
        }
      }
    },
    {
      slug: "content-marketing",
      params: { service: "content-marketing" },
      props: {
        service: {
          id: "3",
          name: "Content Marketing",
          slug: "content-marketing",
          description: "Strategic content creation and marketing to build authority, engage your audience, and drive organic traffic.",
          shortDescription: "Build authority with strategic content.",
          features: [
            "Content strategy development",
            "Blog writing & optimization",
            "Video content creation",
            "Social media content",
            "Email marketing content",
            "Content distribution",
            "Performance tracking",
            "Content repurposing"
          ],
          price: "$1499-3999/month",
          category: "Content Strategy"
        }
      }
    },
    {
      slug: "review-management",
      params: { service: "review-management" },
      props: {
        service: {
          id: "4",
          name: "Review Management",
          slug: "review-management",
          description: "Professional reputation management to build trust, increase positive reviews, and handle negative feedback effectively.",
          shortDescription: "Build trust with professional reputation management.",
          features: [
            "Review monitoring across platforms",
            "Review response management",
            "Review generation campaigns",
            "Reputation repair strategies",
            "Review platform optimization",
            "Customer feedback analysis",
            "Competitor review analysis",
            "Monthly reputation reports"
          ],
          price: "$699-1499/month",
          category: "Reputation Management"
        }
      }
    }
  ];
  return services;
}
const $$service = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$service;
  const { service } = Astro2.props;
  const { service: serviceSlug } = Astro2.params;
  const serviceSchema = {
    name: service.name,
    description: service.description,
    provider: DEFAULT_BUSINESS.name,
    url: `/services/${service.slug}`
  };
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": `${service.name} Services - Professional ${service.category}`, "description": service.description, "service": serviceSchema, "theme": "professional-blue" }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="bg-gradient-to-br from-blue-50 to-indigo-100 py-16"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <!-- Breadcrumb --> <nav class="flex justify-center items-center gap-2 text-sm text-gray-500 mb-6"> <a href="/" class="hover:text-gray-700">Home</a> <span>/</span> <a href="/services" class="hover:text-gray-700">Services</a> <span>/</span> <span class="text-gray-900">${service.name}</span> </nav> <div class="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-4"> ${service.category} </div> <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6"> ${service.name} Services
</h1> <p class="text-xl text-gray-600 mb-8 leading-relaxed"> ${service.description} </p> <div class="flex flex-wrap justify-center gap-6 text-sm"> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-blue-600">${service.features.length}</span> <span class="text-gray-600 ml-1">Features</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-green-600">${service.price}</span> <span class="text-gray-600 ml-1">Investment</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-purple-600">Professional</span> <span class="text-gray-600 ml-1">Service</span> </div> </div> </div> </div> </section>  <section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
What's Included in Our ${service.name} Service
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
Comprehensive ${service.name.toLowerCase()} solutions designed to deliver measurable results for your business.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> ${service.features.map((feature, index) => renderTemplate`<div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow text-center"> <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-semibold text-gray-900 mb-2">${feature}</h3> <p class="text-gray-600 text-sm">
Professional ${feature.toLowerCase()} tailored to your business needs.
</p> </div>`)} </div> </div> </div> </section>  <section class="py-16 bg-gray-50"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Our ${service.name} Process
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
A proven methodology that delivers consistent results through strategic planning and expert execution.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-4 gap-8"> <div class="text-center"> <div class="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
1
</div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Analysis</h3> <p class="text-gray-600">
Comprehensive audit of your current ${service.name.toLowerCase()} performance and competitive landscape.
</p> </div> <div class="text-center"> <div class="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
2
</div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Strategy</h3> <p class="text-gray-600">
Custom ${service.name.toLowerCase()} strategy development based on your business goals and market opportunities.
</p> </div> <div class="text-center"> <div class="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
3
</div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Implementation</h3> <p class="text-gray-600">
Expert execution of your ${service.name.toLowerCase()} strategy with regular monitoring and adjustments.
</p> </div> <div class="text-center"> <div class="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
4
</div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Optimization</h3> <p class="text-gray-600">
Continuous optimization and reporting to maximize your ${service.name.toLowerCase()} ROI and performance.
</p> </div> </div> </div> </div> </section>  <section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto"> <div class="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Ready to Get Started with ${service.name}?
</h2> <p class="text-xl text-gray-600 mb-8"> ${service.shortDescription} Get a free consultation and custom strategy for your business.
</p> <div class="bg-gray-50 rounded-lg p-6 mb-8"> <div class="text-center"> <div class="text-4xl font-bold text-blue-600 mb-2">${service.price}</div> <p class="text-gray-600">Professional ${service.name} Service</p> </div> </div> <div class="flex flex-col sm:flex-row gap-4 justify-center"> <a href="/contact" class="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
Get Free Consultation
</a> <a${addAttribute(`tel:${DEFAULT_BUSINESS.phone}`, "href")} class="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors">
Call ${DEFAULT_BUSINESS.phone} </a> </div> <p class="text-sm text-gray-500 mt-4">
No long-term contracts • 30-day money-back guarantee • Free setup included
</p> </div> </div> </div> </section> ` })}`;
}, "/workspace/CityBoost-Astro/src/pages/services/[service].astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/services/[service].astro";
const $$url = "/services/[service]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$service,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

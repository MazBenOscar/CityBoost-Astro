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

const $$Services = createComponent(($$result, $$props, $$slots) => {
  const services = [
    {
      id: "1",
      name: "Local SEO",
      slug: "local-seo",
      description: "Comprehensive local search engine optimization to help your business dominate local search results and attract more customers.",
      shortDescription: "Dominate local search results and attract more customers.",
      features: [
        "Google My Business optimization",
        "Local keyword research & targeting",
        "Citation building & NAP consistency",
        "Local link building"
      ],
      price: "$999-2499/month",
      category: "Local SEO",
      popular: true
    },
    {
      id: "2",
      name: "Google My Business",
      slug: "google-my-business",
      description: "Complete Google My Business optimization and management to maximize your local visibility and customer engagement.",
      shortDescription: "Maximize your Google My Business presence.",
      features: [
        "Complete GMB profile optimization",
        "Regular post scheduling",
        "Review response management",
        "Photo and video optimization"
      ],
      price: "$499-999/month",
      category: "Local Marketing",
      popular: false
    },
    {
      id: "3",
      name: "Content Marketing",
      slug: "content-marketing",
      description: "Strategic content creation and marketing to build authority, engage your audience, and drive organic traffic.",
      shortDescription: "Build authority with strategic content.",
      features: [
        "Content strategy development",
        "Blog writing & optimization",
        "Video content creation",
        "Social media content"
      ],
      price: "$1499-3999/month",
      category: "Content Strategy",
      popular: true
    },
    {
      id: "4",
      name: "Review Management",
      slug: "review-management",
      description: "Professional reputation management to build trust, increase positive reviews, and handle negative feedback effectively.",
      shortDescription: "Build trust with professional reputation management.",
      features: [
        "Review monitoring across platforms",
        "Review response management",
        "Review generation campaigns",
        "Reputation repair strategies"
      ],
      price: "$699-1499/month",
      category: "Reputation Management",
      popular: false
    }
  ];
  const featuredServices = services.filter((service) => service.popular);
  const allServices = services;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Professional SEO & Digital Marketing Services", "description": "Comprehensive SEO and digital marketing services to grow your business. Local SEO, content marketing, Google My Business optimization, and more.", "theme": "professional-blue" }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="bg-gradient-to-br from-blue-50 to-indigo-100 py-16"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
Professional SEO & Digital Marketing Services
</h1> <p class="text-xl text-gray-600 mb-8 leading-relaxed">
Comprehensive digital marketing solutions designed to grow your business, 
          increase visibility, and drive more qualified leads and customers.
</p> <div class="flex flex-wrap justify-center gap-6 text-sm"> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-blue-600">${services.length}</span> <span class="text-gray-600 ml-1">Services</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-green-600">Expert</span> <span class="text-gray-600 ml-1">Team</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md"> <span class="font-semibold text-purple-600">Results</span> <span class="text-gray-600 ml-1">Driven</span> </div> </div> </div> </div> </section>  ${featuredServices.length > 0 && renderTemplate`<section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Our Most Popular Services
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
These services deliver the highest ROI and are chosen by most of our clients for maximum impact.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 gap-8"> ${featuredServices.map((service) => renderTemplate`<div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group relative"> ${service.popular && renderTemplate`<div class="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
Popular
</div>`} <div class="p-8"> <div class="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-4"> ${service.category} </div> <h3 class="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors"> ${service.name} </h3> <p class="text-gray-600 mb-6 leading-relaxed"> ${service.description} </p> <!-- Features --> <ul class="space-y-3 mb-6"> ${service.features.map((feature) => renderTemplate`<li class="flex items-center gap-3"> <div class="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0"> <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path> </svg> </div> <span class="text-gray-700">${feature}</span> </li>`)} </ul> <div class="flex items-center justify-between pt-6 border-t border-gray-200"> <div> <div class="text-2xl font-bold text-gray-900">${service.price}</div> <div class="text-sm text-gray-500">Professional service</div> </div> <a${addAttribute(`/services/${service.slug}`, "href")} class="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors group-hover:bg-blue-700">
Learn More →
</a> </div> </div> </div>`)} </div> </div> </div> </section>`} <section class="py-16 bg-gray-50"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Complete Service Portfolio
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
From local SEO to comprehensive digital marketing, we offer everything you need to grow your online presence.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> ${allServices.map((service) => renderTemplate`<div class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow text-center group"> <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path> </svg> </div> <div class="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium mb-3"> ${service.category} </div> <h3 class="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors"> ${service.name} </h3> <p class="text-gray-600 text-sm mb-4"> ${service.shortDescription} </p> <div class="text-lg font-bold text-blue-600 mb-4">${service.price}</div> <a${addAttribute(`/services/${service.slug}`, "href")} class="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium text-sm">
Learn More
<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path> </svg> </a> </div>`)} </div> </div> </div> </section>  <section class="py-16"> <div class="container mx-auto px-4"> <div class="max-w-6xl mx-auto"> <div class="text-center mb-12"> <h2 class="text-3xl font-bold text-gray-900 mb-4">
Why Choose Our Services?
</h2> <p class="text-gray-600 max-w-2xl mx-auto">
We combine industry expertise, proven strategies, and cutting-edge tools to deliver exceptional results.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8"> <div class="text-center"> <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </svg> </div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Proven Results</h3> <p class="text-gray-600">
Track record of delivering measurable improvements in rankings, traffic, and conversions for our clients.
</p> </div> <div class="text-center"> <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6"> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path> </svg> </div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Expert Team</h3> <p class="text-gray-600">
Certified professionals with years of experience in SEO, digital marketing, and business growth strategies.
</p> </div> <div class="text-center"> <div class="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" clip-rule="evenodd"></path> <path fill-rule="evenodd" d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" clip-rule="evenodd"></path> </svg> </div> <h3 class="text-xl font-semibold text-gray-900 mb-3">Data-Driven</h3> <p class="text-gray-600">
Every strategy is backed by thorough research, competitive analysis, and continuous performance monitoring.
</p> </div> </div> </div> </div> </section>  <section class="py-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white"> <div class="container mx-auto px-4"> <div class="max-w-4xl mx-auto text-center"> <h2 class="text-3xl md:text-4xl font-bold mb-6">
Ready to Grow Your Business?
</h2> <p class="text-xl text-blue-100 mb-8">
Get a free consultation and discover which services will deliver the best results for your business.
</p> <div class="flex flex-col sm:flex-row gap-4 justify-center"> <a href="/contact" class="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
Get Free Consultation
</a> <a${addAttribute(`tel:${DEFAULT_BUSINESS.phone}`, "href")} class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
Call ${DEFAULT_BUSINESS.phone} </a> </div> <p class="text-sm text-blue-200 mt-6">
No obligation • Free strategy session • Custom recommendations
</p> </div> </div> </section> ` })}`;
}, "/workspace/CityBoost-Astro/src/pages/services.astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/services.astro";
const $$url = "/services";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Services,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

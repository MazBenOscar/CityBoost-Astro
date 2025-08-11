import { createComponent, renderComponent, renderTemplate, maybeRenderHead, addAttribute } from '../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { generateBreadcrumbSchema, $$BaseLayout, $$Header, $$Footer } from '../chunks/1754932247215/BaseLayout.mjs';
export { renderers } from '../renderers.mjs';
import 'clsx';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                      */
import 'react';
import 'react-dom/server';

const $$Contact = createComponent(($$result, $$props, $$slots) => {
  const title = "Contact Us - Get Your Free Consultation Today";
  const description = "Ready to grow your business? Contact our expert team for a free consultation and discover how we can help you dominate your local market.";
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" }
  ];
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const businessInfo = {
    phone: "(555) 123-4567",
    email: "info@cityboost.com",
    address: "123 Business Ave, Suite 100, Your City, ST 12345"};
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title, "description": description, "structuredData": breadcrumbSchema }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "currentPath": "/contact" })} ${maybeRenderHead()}<main> <!-- Page Header --> <section class="bg-gradient-to-br from-professional-50 via-white to-professional-100 py-16"> <div class="container-custom"> <div class="mx-auto max-w-3xl text-center"> <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
Let's <span class="gradient-text">Grow Your Business</span> Together
</h1> <p class="mt-6 text-lg leading-8 text-gray-600">
Ready to dominate your local market? Get a free consultation and discover 
            how our AI-powered strategies can transform your business.
</p> </div> </div> </section> <!-- Contact Section --> <section class="section-padding bg-white"> <div class="container-custom"> <div class="grid gap-16 lg:grid-cols-2 lg:gap-24"> <!-- Contact Form --> <div class="animate-fade-in-up"> <h2 class="text-2xl font-bold text-gray-900 mb-8">Send Us a Message</h2> <form class="space-y-6" action="/api/contact" method="POST"> <div class="grid gap-6 sm:grid-cols-2"> <div> <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">
First Name *
</label> <input type="text" id="firstName" name="firstName" required class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors" placeholder="John"> </div> <div> <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">
Last Name *
</label> <input type="text" id="lastName" name="lastName" required class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors" placeholder="Doe"> </div> </div> <div> <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
Email Address *
</label> <input type="email" id="email" name="email" required class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors" placeholder="john@example.com"> </div> <div> <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
Phone Number
</label> <input type="tel" id="phone" name="phone" class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors" placeholder="(555) 123-4567"> </div> <div> <label for="company" class="block text-sm font-medium text-gray-700 mb-2">
Company Name
</label> <input type="text" id="company" name="company" class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors" placeholder="Your Company"> </div> <div> <label for="service" class="block text-sm font-medium text-gray-700 mb-2">
Service Interested In
</label> <select id="service" name="service" class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors"> <option value="">Select a service...</option> <option value="local-seo">Local SEO Optimization</option> <option value="web-design">Website Design & Development</option> <option value="content-marketing">Content Marketing</option> <option value="digital-advertising">Digital Advertising</option> <option value="seo-consulting">SEO Consulting</option> <option value="social-media">Social Media Management</option> <option value="other">Other</option> </select> </div> <div> <label for="budget" class="block text-sm font-medium text-gray-700 mb-2">
Monthly Budget Range
</label> <select id="budget" name="budget" class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors"> <option value="">Select budget range...</option> <option value="under-1000">Under $1,000</option> <option value="1000-2500">$1,000 - $2,500</option> <option value="2500-5000">$2,500 - $5,000</option> <option value="5000-10000">$5,000 - $10,000</option> <option value="over-10000">Over $10,000</option> </select> </div> <div> <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
Message *
</label> <textarea id="message" name="message" rows="5" required class="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-professional-500 focus:outline-none focus:ring-2 focus:ring-professional-500 focus:ring-offset-2 transition-colors" placeholder="Tell us about your business and how we can help you grow..."></textarea> </div> <div class="flex items-start"> <div class="flex items-center h-5"> <input id="consent" name="consent" type="checkbox" required class="focus:ring-professional-500 h-4 w-4 text-professional-600 border-gray-300 rounded"> </div> <div class="ml-3 text-sm"> <label for="consent" class="text-gray-600">
I agree to receive communications from CityBoost and understand 
                    that I can unsubscribe at any time. *
</label> </div> </div> <button type="submit" class="btn btn-primary btn-lg w-full">
Send Message
<svg class="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path> </svg> </button> </form> </div> <!-- Contact Information --> <div class="animate-fade-in-up" style="animation-delay: 0.2s;"> <h2 class="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h2> <!-- Contact Methods --> <div class="space-y-8"> <!-- Phone --> <div class="flex items-start space-x-4"> <div class="flex-shrink-0"> <div class="h-12 w-12 rounded-lg bg-professional-100 flex items-center justify-center"> <svg class="h-6 w-6 text-professional-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path> </svg> </div> </div> <div> <h3 class="text-lg font-semibold text-gray-900">Phone</h3> <p class="text-gray-600 mb-2">Speak with our experts</p> <a${addAttribute(`tel:${businessInfo.phone.replace(/\D/g, "")}`, "href")} class="text-professional-600 font-medium hover:text-professional-700 transition-colors"> ${businessInfo.phone} </a> </div> </div> <!-- Email --> <div class="flex items-start space-x-4"> <div class="flex-shrink-0"> <div class="h-12 w-12 rounded-lg bg-professional-100 flex items-center justify-center"> <svg class="h-6 w-6 text-professional-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> </div> </div> <div> <h3 class="text-lg font-semibold text-gray-900">Email</h3> <p class="text-gray-600 mb-2">Send us a message</p> <a${addAttribute(`mailto:${businessInfo.email}`, "href")} class="text-professional-600 font-medium hover:text-professional-700 transition-colors"> ${businessInfo.email} </a> </div> </div> <!-- Address --> <div class="flex items-start space-x-4"> <div class="flex-shrink-0"> <div class="h-12 w-12 rounded-lg bg-professional-100 flex items-center justify-center"> <svg class="h-6 w-6 text-professional-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path> </svg> </div> </div> <div> <h3 class="text-lg font-semibold text-gray-900">Office</h3> <p class="text-gray-600 mb-2">Visit us in person</p> <address class="text-professional-600 not-italic"> ${businessInfo.address} </address> </div> </div> </div> <!-- Business Hours --> <div class="mt-12 p-6 bg-gray-50 rounded-2xl"> <h3 class="text-lg font-semibold text-gray-900 mb-4">Business Hours</h3> <div class="space-y-2 text-sm"> <div class="flex justify-between"> <span class="text-gray-600">Monday - Friday:</span> <span class="text-gray-900 font-medium">9:00 AM - 6:00 PM</span> </div> <div class="flex justify-between"> <span class="text-gray-600">Saturday:</span> <span class="text-gray-900 font-medium">10:00 AM - 4:00 PM</span> </div> <div class="flex justify-between"> <span class="text-gray-600">Sunday:</span> <span class="text-gray-900 font-medium">Closed</span> </div> </div> </div> <!-- Quick Response Promise --> <div class="mt-8 p-6 bg-professional-50 rounded-2xl border border-professional-200"> <div class="flex items-center space-x-3"> <div class="flex-shrink-0"> <svg class="h-8 w-8 text-professional-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg> </div> <div> <h4 class="text-lg font-semibold text-professional-900">Quick Response Guarantee</h4> <p class="text-professional-700">We respond to all inquiries within 1 hour during business hours.</p> </div> </div> </div> </div> </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "/workspace/CityBoost-Astro/src/pages/contact.astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/contact.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

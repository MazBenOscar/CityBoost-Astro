import { createComponent, renderComponent, renderTemplate, maybeRenderHead, Fragment, addAttribute } from '../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { $$BaseLayout, calculateReadingTime, formatDate } from '../chunks/1754932247215/BaseLayout.mjs';
import { getBlogArticles, getContentSilos } from '../chunks/1754932247215/supabase.mjs';
/* empty css                                     */
export { renderers } from '../renderers.mjs';
import 'clsx';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                      */
import '@supabase/supabase-js';
import 'react';
import 'react-dom/server';

const $$Blog = createComponent(async ($$result, $$props, $$slots) => {
  let articles = [];
  let contentSilos = [];
  let error = null;
  try {
    articles = await getBlogArticles("published", 20);
    contentSilos = await getContentSilos();
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load blog content";
    console.error("Blog page error:", err);
  }
  const articlesBySilo = articles.reduce((acc, article) => {
    const siloName = article.content_silos?.name || "General";
    if (!acc[siloName]) {
      acc[siloName] = [];
    }
    acc[siloName].push(article);
    return acc;
  }, {});
  const featuredArticles = articles.slice(0, 3);
  articles.slice(3, 9);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Blog - Expert Insights & Local SEO Tips", "description": "Discover expert insights, local SEO strategies, and digital marketing tips. Stay updated with the latest trends and best practices for growing your business online.", "theme": "professional-blue", "data-astro-cid-ijnerlr2": true }, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="bg-gradient-to-br from-blue-50 to-indigo-100 py-16" data-astro-cid-ijnerlr2> <div class="container mx-auto px-4" data-astro-cid-ijnerlr2> <div class="text-center max-w-4xl mx-auto" data-astro-cid-ijnerlr2> <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-astro-cid-ijnerlr2>
Expert Insights & Local SEO Tips
</h1> <p class="text-lg text-gray-600 mb-8" data-astro-cid-ijnerlr2>
Stay ahead of the curve with our AI-powered content covering the latest in local SEO,
          digital marketing strategies, and business growth tactics.
</p> <!-- Content Stats --> <div class="flex flex-wrap justify-center gap-6 text-sm" data-astro-cid-ijnerlr2> <div class="bg-white rounded-lg px-4 py-2 shadow-md" data-astro-cid-ijnerlr2> <span class="font-semibold text-blue-600" data-astro-cid-ijnerlr2>${articles.length}</span> <span class="text-gray-600 ml-1" data-astro-cid-ijnerlr2>Articles</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md" data-astro-cid-ijnerlr2> <span class="font-semibold text-green-600" data-astro-cid-ijnerlr2>${contentSilos.length}</span> <span class="text-gray-600 ml-1" data-astro-cid-ijnerlr2>Topics</span> </div> <div class="bg-white rounded-lg px-4 py-2 shadow-md" data-astro-cid-ijnerlr2> <span class="font-semibold text-purple-600" data-astro-cid-ijnerlr2>AI-Generated</span> <span class="text-gray-600 ml-1" data-astro-cid-ijnerlr2>Content</span> </div> </div> </div> </div> </section> ${error ? renderTemplate`<!-- Error State -->
    <section class="py-16" data-astro-cid-ijnerlr2> <div class="container mx-auto px-4" data-astro-cid-ijnerlr2> <div class="max-w-2xl mx-auto text-center" data-astro-cid-ijnerlr2> <div class="bg-red-50 border border-red-200 rounded-lg p-8" data-astro-cid-ijnerlr2> <div class="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4" data-astro-cid-ijnerlr2> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-ijnerlr2> <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" data-astro-cid-ijnerlr2></path> </svg> </div> <h2 class="text-2xl font-bold text-red-800 mb-2" data-astro-cid-ijnerlr2>Unable to Load Blog Content</h2> <p class="text-red-700 mb-4" data-astro-cid-ijnerlr2>${error}</p> <p class="text-sm text-red-600" data-astro-cid-ijnerlr2>
This is likely due to Supabase configuration or network connectivity. 
              Check your environment variables and database connection.
</p> <button onclick="window.location.reload()" class="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors" data-astro-cid-ijnerlr2>
Retry Loading
</button> </div> </div> </div> </section>` : renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-ijnerlr2": true }, { "default": async ($$result3) => renderTemplate`${featuredArticles.length > 0 && renderTemplate`<section class="py-16" data-astro-cid-ijnerlr2> <div class="container mx-auto px-4" data-astro-cid-ijnerlr2> <div class="text-center mb-12" data-astro-cid-ijnerlr2> <h2 class="text-3xl font-bold text-gray-900 mb-4" data-astro-cid-ijnerlr2>Featured Articles</h2> <p class="text-gray-600 max-w-2xl mx-auto" data-astro-cid-ijnerlr2>
Our most popular and impactful content, powered by advanced AI research and optimization.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-astro-cid-ijnerlr2> ${featuredArticles.map((article) => {
    const readingTime = calculateReadingTime(article.content || "");
    return renderTemplate`<article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group" data-astro-cid-ijnerlr2> ${article.featured_image && renderTemplate`<div class="aspect-video overflow-hidden" data-astro-cid-ijnerlr2> <img${addAttribute(article.featured_image, "src")}${addAttribute(article.title, "alt")} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" data-astro-cid-ijnerlr2> </div>`} <div class="p-6" data-astro-cid-ijnerlr2> <div class="flex items-center gap-2 text-xs text-gray-500 mb-3" data-astro-cid-ijnerlr2> ${article.content_silos?.name && renderTemplate`<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full" data-astro-cid-ijnerlr2> ${article.content_silos.name} </span>`} <span data-astro-cid-ijnerlr2>${readingTime} min read</span> <span data-astro-cid-ijnerlr2>•</span> <span data-astro-cid-ijnerlr2>${formatDate(article.created_at)}</span> </div> <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors" data-astro-cid-ijnerlr2> <a${addAttribute(`/blog/${article.slug}`, "href")} class="block" data-astro-cid-ijnerlr2> ${article.title} </a> </h3> ${article.excerpt && renderTemplate`<p class="text-gray-600 mb-4 line-clamp-3" data-astro-cid-ijnerlr2>${article.excerpt}</p>`} <div class="flex items-center justify-between" data-astro-cid-ijnerlr2> <span class="text-sm text-gray-500" data-astro-cid-ijnerlr2>By ${article.author}</span> <a${addAttribute(`/blog/${article.slug}`, "href")} class="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1" data-astro-cid-ijnerlr2>
Read More
<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-ijnerlr2> <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" data-astro-cid-ijnerlr2></path> </svg> </a> </div> </div> </article>`;
  })} </div> </div> </section>`}${Object.keys(articlesBySilo).length > 0 && renderTemplate`<section class="py-16 bg-gray-50" data-astro-cid-ijnerlr2> <div class="container mx-auto px-4" data-astro-cid-ijnerlr2> <div class="text-center mb-12" data-astro-cid-ijnerlr2> <h2 class="text-3xl font-bold text-gray-900 mb-4" data-astro-cid-ijnerlr2>Browse by Topic</h2> <p class="text-gray-600 max-w-2xl mx-auto" data-astro-cid-ijnerlr2>
Explore our content organized by topic areas. Each article is researched, written, and optimized by AI.
</p> </div> ${Object.entries(articlesBySilo).map(([siloName, siloArticles]) => renderTemplate`<div class="mb-12 last:mb-0" data-astro-cid-ijnerlr2> <div class="flex items-center justify-between mb-6" data-astro-cid-ijnerlr2> <h3 class="text-2xl font-bold text-gray-900" data-astro-cid-ijnerlr2>${siloName}</h3> <span class="text-sm text-gray-500" data-astro-cid-ijnerlr2>${siloArticles.length} articles</span> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-astro-cid-ijnerlr2> ${siloArticles.slice(0, 6).map((article) => {
    const readingTime = calculateReadingTime(article.content || "");
    return renderTemplate`<article class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow" data-astro-cid-ijnerlr2> <div class="flex items-center gap-2 text-xs text-gray-500 mb-3" data-astro-cid-ijnerlr2> <span data-astro-cid-ijnerlr2>${readingTime} min read</span> <span data-astro-cid-ijnerlr2>•</span> <span data-astro-cid-ijnerlr2>${formatDate(article.created_at)}</span> </div> <h4 class="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors" data-astro-cid-ijnerlr2> <a${addAttribute(`/blog/${article.slug}`, "href")} data-astro-cid-ijnerlr2>${article.title}</a> </h4> ${article.excerpt && renderTemplate`<p class="text-gray-600 text-sm mb-3 line-clamp-2" data-astro-cid-ijnerlr2>${article.excerpt}</p>`} <div class="flex items-center justify-between text-sm" data-astro-cid-ijnerlr2> <span class="text-gray-500" data-astro-cid-ijnerlr2>By ${article.author}</span> <a${addAttribute(`/blog/${article.slug}`, "href")} class="text-blue-600 hover:text-blue-800 font-medium" data-astro-cid-ijnerlr2>
Read →
</a> </div> </article>`;
  })} </div> </div>`)} </div> </section>`}${articles.length === 0 && renderTemplate`<section class="py-16" data-astro-cid-ijnerlr2> <div class="container mx-auto px-4" data-astro-cid-ijnerlr2> <div class="max-w-2xl mx-auto text-center" data-astro-cid-ijnerlr2> <div class="w-20 h-20 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-6" data-astro-cid-ijnerlr2> <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-ijnerlr2> <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" data-astro-cid-ijnerlr2></path> </svg> </div> <h2 class="text-2xl font-bold text-gray-900 mb-4" data-astro-cid-ijnerlr2>No Articles Yet</h2> <p class="text-gray-600 mb-6" data-astro-cid-ijnerlr2>
The AI content pipeline is ready to generate high-quality articles. 
                Start by creating content silos and topics in the admin dashboard.
</p> <a href="/admin" class="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors" data-astro-cid-ijnerlr2> <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-ijnerlr2> <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" data-astro-cid-ijnerlr2></path> </svg>
Start Creating Content
</a> </div> </div> </section>`}` })}`}` })} `;
}, "/workspace/CityBoost-Astro/src/pages/blog.astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/blog.astro";
const $$url = "/blog";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Blog,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

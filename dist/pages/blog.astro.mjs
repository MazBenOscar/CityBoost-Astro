import { createComponent, renderComponent, renderTemplate, maybeRenderHead, addAttribute } from '../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { $$BaseLayout, calculateReadingTime, formatDate } from '../chunks/1754932247215/BaseLayout.mjs';
import { getBlogArticles } from '../chunks/1754932247215/supabase.mjs';
/* empty css                                      */
export { renderers } from '../renderers.mjs';
import 'clsx';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                      */
import '@supabase/supabase-js';
import 'react';
import 'react-dom/server';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  let articles = [];
  let error = null;
  try {
    articles = await getBlogArticles("published", 50);
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load blog articles";
    console.error("Blog index page error:", err);
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Blog - Latest Articles & Insights", "description": "Browse our latest blog articles covering local SEO, digital marketing, and business growth strategies. AI-powered content to help your business succeed online.", "theme": "professional-blue", "data-astro-cid-5tznm7mj": true }, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="bg-gradient-to-br from-blue-50 to-indigo-100 py-12" data-astro-cid-5tznm7mj> <div class="container mx-auto px-4" data-astro-cid-5tznm7mj> <div class="text-center max-w-3xl mx-auto" data-astro-cid-5tznm7mj> <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-astro-cid-5tznm7mj>
Latest Articles
</h1> <p class="text-lg text-gray-600 mb-6" data-astro-cid-5tznm7mj>
Stay updated with expert insights on local SEO, digital marketing, and business growth strategies.
</p> <div class="inline-flex items-center bg-white rounded-lg px-4 py-2 shadow-md" data-astro-cid-5tznm7mj> <span class="font-semibold text-blue-600" data-astro-cid-5tznm7mj>${articles.length}</span> <span class="text-gray-600 ml-1" data-astro-cid-5tznm7mj>Published Articles</span> </div> </div> </div> </section> ${error ? renderTemplate`<!-- Error State -->
    <section class="py-16" data-astro-cid-5tznm7mj> <div class="container mx-auto px-4" data-astro-cid-5tznm7mj> <div class="max-w-2xl mx-auto text-center" data-astro-cid-5tznm7mj> <div class="bg-red-50 border border-red-200 rounded-lg p-8" data-astro-cid-5tznm7mj> <div class="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4" data-astro-cid-5tznm7mj> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-5tznm7mj> <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" data-astro-cid-5tznm7mj></path> </svg> </div> <h2 class="text-2xl font-bold text-red-800 mb-2" data-astro-cid-5tznm7mj>Unable to Load Articles</h2> <p class="text-red-700 mb-4" data-astro-cid-5tznm7mj>${error}</p> <p class="text-sm text-red-600" data-astro-cid-5tznm7mj>
Please check your Supabase configuration and database connection.
</p> <button onclick="window.location.reload()" class="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors" data-astro-cid-5tznm7mj>
Retry Loading
</button> </div> </div> </div> </section>` : renderTemplate`<!-- Articles List -->
    <section class="py-16" data-astro-cid-5tznm7mj> <div class="container mx-auto px-4" data-astro-cid-5tznm7mj> ${articles.length === 0 ? renderTemplate`<!-- Empty State -->
          <div class="text-center py-16" data-astro-cid-5tznm7mj> <div class="w-24 h-24 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-6" data-astro-cid-5tznm7mj> <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-5tznm7mj> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" data-astro-cid-5tznm7mj></path> </svg> </div> <h2 class="text-2xl font-bold text-gray-900 mb-2" data-astro-cid-5tznm7mj>No Articles Published Yet</h2> <p class="text-gray-600 max-w-md mx-auto" data-astro-cid-5tznm7mj>
We're working on creating amazing content for you. Check back soon for the latest insights and tips!
</p> </div>` : renderTemplate`<!-- Simple Articles List -->
          <div class="max-w-4xl mx-auto" data-astro-cid-5tznm7mj> <div class="space-y-8" data-astro-cid-5tznm7mj> ${articles.map((article) => {
    const readingTime = calculateReadingTime(article.content || "");
    return renderTemplate`<article class="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow" data-astro-cid-5tznm7mj> <div class="flex items-center gap-2 text-sm text-gray-500 mb-2" data-astro-cid-5tznm7mj> ${article.content_silos?.name && renderTemplate`<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs" data-astro-cid-5tznm7mj> ${article.content_silos.name} </span>`} <span data-astro-cid-5tznm7mj>${readingTime} min read</span> <span data-astro-cid-5tznm7mj>•</span> <span data-astro-cid-5tznm7mj>${formatDate(article.publish_date || article.created_at)}</span> </div> <h2 class="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600" data-astro-cid-5tznm7mj> <a${addAttribute(`/blog/${article.slug}`, "href")} class="block" data-astro-cid-5tznm7mj> ${article.title} </a> </h2> ${article.excerpt && renderTemplate`<p class="text-gray-600 mb-4 leading-relaxed" data-astro-cid-5tznm7mj>${article.excerpt}</p>`} <div class="flex items-center justify-between pt-4 border-t border-gray-100" data-astro-cid-5tznm7mj> <span class="text-sm text-gray-500" data-astro-cid-5tznm7mj>By ${article.author}</span> <a${addAttribute(`/blog/${article.slug}`, "href")} class="text-blue-600 hover:text-blue-800 font-medium text-sm" data-astro-cid-5tznm7mj>
Read Article →
</a> </div> </article>`;
  })} </div> </div>`}  ${articles.length > 0 && articles.length >= 50 && renderTemplate`<div class="text-center mt-12" data-astro-cid-5tznm7mj> <button class="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium" onclick="/* Future: Load more functionality */" data-astro-cid-5tznm7mj>
Load More Articles
</button> </div>`} </div> </section>`}` })} `;
}, "/workspace/CityBoost-Astro/src/pages/blog/index.astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/blog/index.astro";
const $$url = "/blog";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

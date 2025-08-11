import { createAstro, createComponent, renderComponent, renderTemplate, maybeRenderHead, unescapeHTML, addAttribute } from '../../chunks/1754932247215/astro/server.mjs';
import 'kleur/colors';
import { calculateReadingTime, $$BaseLayout, formatDate } from '../../chunks/1754932247215/BaseLayout.mjs';
import { getBlogArticles } from '../../chunks/1754932247215/supabase.mjs';
/* empty css                                          */
export { renderers } from '../../renderers.mjs';
import 'clsx';
import 'html-escaper';
import '@oslojs/encoding';
import 'cssesc';
/* empty css                                         */
import '@supabase/supabase-js';
import 'react';
import 'react-dom/server';

const $$Astro = createAstro("https://cityboost-astro.pages.dev");
async function getStaticPaths() {
  try {
    const articles = await getBlogArticles("published", 100);
    return articles.map((article) => ({
      params: { slug: article.slug },
      props: { article }
    }));
  } catch (error) {
    console.error("Error fetching articles for static paths:", error);
    return [];
  }
}
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const { article } = Astro2.props;
  if (!article) {
    return new Response(null, {
      status: 404,
      statusText: "Article not found"
    });
  }
  let relatedArticles = [];
  try {
    const allArticles = await getBlogArticles("published", 20);
    relatedArticles = allArticles.filter((a) => a.id !== article.id && a.silo_id === article.silo_id).slice(0, 3);
  } catch (error) {
    console.error("Error fetching related articles:", error);
  }
  const readingTime = calculateReadingTime(article.content || "");
  const articleSchema = {
    title: article.title,
    description: article.meta_description || article.excerpt || `Article about ${article.title}`,
    author: article.author,
    publishDate: article.publish_date || article.created_at,
    modifiedDate: article.updated_at,
    image: article.featured_image,
    url: `/blog/${article.slug}`
  };
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": article.title, "description": article.meta_description || article.excerpt, "image": article.featured_image, "article": articleSchema, "theme": "professional-blue", "data-astro-cid-7jjqptxk": true }, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<article class="py-8" data-astro-cid-7jjqptxk> <div class="container mx-auto px-4" data-astro-cid-7jjqptxk> <!-- Breadcrumb --> <nav class="flex items-center gap-2 text-sm text-gray-500 mb-8" data-astro-cid-7jjqptxk> <a href="/" class="hover:text-gray-700" data-astro-cid-7jjqptxk>Home</a> <span data-astro-cid-7jjqptxk>/</span> <a href="/blog" class="hover:text-gray-700" data-astro-cid-7jjqptxk>Blog</a> <span data-astro-cid-7jjqptxk>/</span> <span class="text-gray-900" data-astro-cid-7jjqptxk>${article.title}</span> </nav> <!-- Article Meta --> <div class="max-w-4xl mx-auto" data-astro-cid-7jjqptxk> <div class="text-center mb-8" data-astro-cid-7jjqptxk> ${article.content_silos?.name && renderTemplate`<div class="mb-4" data-astro-cid-7jjqptxk> <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium" data-astro-cid-7jjqptxk> ${article.content_silos.name} </span> </div>`} <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight" data-astro-cid-7jjqptxk> ${article.title} </h1> ${article.excerpt && renderTemplate`<p class="text-xl text-gray-600 mb-6 leading-relaxed" data-astro-cid-7jjqptxk> ${article.excerpt} </p>`} <!-- Article Info --> <div class="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500" data-astro-cid-7jjqptxk> <div class="flex items-center gap-2" data-astro-cid-7jjqptxk> <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> <span data-astro-cid-7jjqptxk>By ${article.author}</span> </div> <div class="flex items-center gap-2" data-astro-cid-7jjqptxk> <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> <span data-astro-cid-7jjqptxk>${formatDate(article.publish_date || article.created_at)}</span> </div> <div class="flex items-center gap-2" data-astro-cid-7jjqptxk> <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> <span data-astro-cid-7jjqptxk>${readingTime} min read</span> </div> ${article.seo_data?.word_count && renderTemplate`<div class="flex items-center gap-2" data-astro-cid-7jjqptxk> <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> <span data-astro-cid-7jjqptxk>${article.seo_data.word_count.toLocaleString()} words</span> </div>`} </div> </div> <!-- Featured Image --> ${article.featured_image && renderTemplate`<div class="mb-12" data-astro-cid-7jjqptxk> <img${addAttribute(article.featured_image, "src")}${addAttribute(article.title, "alt")} class="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg" loading="lazy" data-astro-cid-7jjqptxk> </div>`} <!-- Article Content --> <div class="prose prose-lg max-w-none" data-astro-cid-7jjqptxk> <div data-astro-cid-7jjqptxk>${unescapeHTML(article.content?.replace(/\n/g, "<br>"))}</div> </div> <!-- Article Footer --> <div class="mt-12 pt-8 border-t border-gray-200" data-astro-cid-7jjqptxk> <div class="flex items-center justify-between" data-astro-cid-7jjqptxk> <div class="text-sm text-gray-500" data-astro-cid-7jjqptxk> <p data-astro-cid-7jjqptxk>Published on ${formatDate(article.publish_date || article.created_at)}</p> ${article.updated_at !== article.created_at && renderTemplate`<p data-astro-cid-7jjqptxk>Updated on ${formatDate(article.updated_at)}</p>`} </div> <!-- Social Sharing --> <div class="flex items-center gap-4" data-astro-cid-7jjqptxk> <span class="text-sm text-gray-500" data-astro-cid-7jjqptxk>Share:</span> <a${addAttribute(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`${Astro2.site}${Astro2.url.pathname}`)}`, "href")} target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:text-blue-600" aria-label="Share on Twitter" data-astro-cid-7jjqptxk> <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" data-astro-cid-7jjqptxk></path> </svg> </a> <a${addAttribute(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${Astro2.site}${Astro2.url.pathname}`)}`, "href")} target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-700" aria-label="Share on Facebook" data-astro-cid-7jjqptxk> <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> </a> <a${addAttribute(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`${Astro2.site}${Astro2.url.pathname}`)}&title=${encodeURIComponent(article.title)}`, "href")} target="_blank" rel="noopener noreferrer" class="text-blue-700 hover:text-blue-800" aria-label="Share on LinkedIn" data-astro-cid-7jjqptxk> <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> </a> </div> </div> </div> </div> </div> </article>  ${relatedArticles.length > 0 && renderTemplate`<section class="py-16 bg-gray-50" data-astro-cid-7jjqptxk> <div class="container mx-auto px-4" data-astro-cid-7jjqptxk> <div class="max-w-4xl mx-auto" data-astro-cid-7jjqptxk> <h2 class="text-2xl font-bold text-gray-900 mb-8" data-astro-cid-7jjqptxk>Related Articles</h2> <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-astro-cid-7jjqptxk> ${relatedArticles.map((relatedArticle) => {
    const relatedReadingTime = calculateReadingTime(relatedArticle.content || "");
    return renderTemplate`<article class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow" data-astro-cid-7jjqptxk> <div class="text-xs text-gray-500 mb-2" data-astro-cid-7jjqptxk> ${relatedReadingTime} min read • ${formatDate(relatedArticle.created_at)} </div> <h3 class="text-lg font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors" data-astro-cid-7jjqptxk> <a${addAttribute(`/blog/${relatedArticle.slug}`, "href")} data-astro-cid-7jjqptxk>${relatedArticle.title}</a> </h3> ${relatedArticle.excerpt && renderTemplate`<p class="text-gray-600 text-sm mb-4 line-clamp-3" data-astro-cid-7jjqptxk>${relatedArticle.excerpt}</p>`} <a${addAttribute(`/blog/${relatedArticle.slug}`, "href")} class="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1" data-astro-cid-7jjqptxk>
Read More
<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-7jjqptxk> <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" data-astro-cid-7jjqptxk></path> </svg> </a> </article>`;
  })} </div> </div> </div> </section>`}
) : null}
` })} `;
}, "/workspace/CityBoost-Astro/src/pages/blog/[...slug].astro", void 0);

const $$file = "/workspace/CityBoost-Astro/src/pages/blog/[...slug].astro";
const $$url = "/blog/[...slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Allow-Credentials': 'false'
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { article_id, optimization_type = 'full' } = await req.json();

    if (!article_id) {
      throw new Error('article_id is required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const claudeApiKey = Deno.env.get('CLAUDE_API_KEY');
    const dataforSeoLogin = Deno.env.get('DATAFORSEO_LOGIN');
    const dataforSeoPassword = Deno.env.get('DATAFORSEO_PASSWORD');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // Get article with related data
    const articleResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles?id=eq.${article_id}&select=*,blog_topics(target_keywords),content_silos(name,slug)`, {
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey
      }
    });

    if (!articleResponse.ok) {
      throw new Error('Failed to fetch article details');
    }

    const articles = await articleResponse.json();
    if (articles.length === 0) {
      throw new Error('Article not found');
    }

    const article = articles[0];
    let optimization_results = {
      seo_score: 0,
      readability_score: 0,
      keyword_density: {},
      suggestions: [],
      optimized_meta: {},
      schema_markup: null
    };

    // Basic SEO Analysis
    const content = article.content || '';
    const title = article.title || '';
    const target_keyword = article.blog_topics?.target_keywords?.[0] || title.split(' ').slice(0, 2).join(' ');
    
    // Content analysis
    const word_count = content.split(/\s+/).length;
    const title_has_keyword = title.toLowerCase().includes(target_keyword.toLowerCase());
    const content_has_keyword = content.toLowerCase().includes(target_keyword.toLowerCase());
    const headings_count = (content.match(/^#{1,6}/gm) || []).length;
    const links_count = (content.match(/\[.*?\]\(.*?\)/g) || []).length;

    // Calculate basic SEO score
    let seo_score = 0;
    if (word_count >= 1000) seo_score += 20;
    if (title_has_keyword) seo_score += 20;
    if (content_has_keyword) seo_score += 15;
    if (headings_count >= 3) seo_score += 15;
    if (article.meta_description && article.meta_description.length <= 160) seo_score += 10;
    if (links_count >= 2) seo_score += 10;
    if (article.featured_image) seo_score += 10;

    optimization_results.seo_score = Math.min(seo_score, 100);
    optimization_results.readability_score = Math.max(60, Math.min(90, 100 - (word_count / 50))); // Simple readability estimate

    // Generate suggestions
    const suggestions = [];
    if (word_count < 1000) suggestions.push('Increase content length to at least 1000 words');
    if (!title_has_keyword) suggestions.push(`Include target keyword "${target_keyword}" in title`);
    if (headings_count < 3) suggestions.push('Add more headings and subheadings for better structure');
    if (!article.meta_description) suggestions.push('Add meta description (150-160 characters)');
    if (!article.featured_image) suggestions.push('Add featured image for better engagement');
    if (links_count < 2) suggestions.push('Add internal and external links');

    optimization_results.suggestions = suggestions;

    // Advanced optimization with Claude API
    if (claudeApiKey && optimization_type === 'full') {
      try {
        const optimization_prompt = `Analyze and optimize this blog article for SEO:

Title: ${article.title}
Current Meta Description: ${article.meta_description || 'None'}
Target Keyword: ${target_keyword}
Content: ${content.substring(0, 3000)}...

Provide:
1. Optimized meta description (150-160 characters)
2. SEO improvements for the title
3. Content optimization suggestions
4. Internal linking opportunities
5. Schema.org JSON-LD markup for Article type

Format response as JSON with keys: optimized_meta_description, optimized_title, content_suggestions, internal_links, schema_markup`;

        const optimizationResponse = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${claudeApiKey}`,
            'Content-Type': 'application/json',
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1500,
            messages: [
              {
                role: 'user',
                content: optimization_prompt
              }
            ],
            temperature: 0.3
          })
        });

        if (optimizationResponse.ok) {
          const optimizationResult = await optimizationResponse.json();
          if (optimizationResult.content && optimizationResult.content[0]) {
            try {
              const optimizations = JSON.parse(optimizationResult.content[0].text);
              optimization_results.optimized_meta = optimizations;
              
              // Update SEO score for Claude optimizations
              optimization_results.seo_score = Math.min(optimization_results.seo_score + 10, 100);
            } catch (parseError) {
              console.log('Claude response not JSON, using text suggestions');
              optimization_results.claude_suggestions = optimizationResult.content[0].text;
            }
          }
        }
      } catch (error) {
        console.log('Claude optimization unavailable:', error.message);
      }
    }

    // Generate Schema.org markup
    const schema_markup = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': article.title,
      'description': article.meta_description || article.excerpt || `Article about ${article.title}`,
      'author': {
        '@type': 'Organization',
        'name': article.author || 'AI Content Generator'
      },
      'publisher': {
        '@type': 'Organization',
        'name': article.content_silos?.name || 'Blog Publisher'
      },
      'datePublished': article.created_at,
      'dateModified': article.updated_at,
      'url': `/blog/${article.slug}`,
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': `/blog/${article.slug}`
      }
    };

    if (article.featured_image) {
      schema_markup.image = article.featured_image;
    }

    optimization_results.schema_markup = schema_markup;

    // Update article with optimization data
    const updated_seo_data = {
      ...article.seo_data,
      seo_score: optimization_results.seo_score,
      readability_score: optimization_results.readability_score,
      word_count: word_count,
      target_keyword: target_keyword,
      optimization_suggestions: suggestions,
      schema_markup: schema_markup,
      last_optimization: new Date().toISOString()
    };

    const updateResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles?id=eq.${article_id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        seo_data: updated_seo_data,
        status: 'review', // Mark as ready for review
        updated_at: new Date().toISOString()
      })
    });

    if (!updateResponse.ok) {
      throw new Error('Failed to update article with optimization data');
    }

    const optimizedArticle = await updateResponse.json();

    return new Response(JSON.stringify({
      data: {
        message: 'Article optimized successfully',
        article: optimizedArticle[0],
        optimization_results: {
          seo_score: optimization_results.seo_score,
          readability_score: optimization_results.readability_score,
          suggestions_count: suggestions.length,
          has_claude_optimization: !!optimization_results.optimized_meta,
          has_schema_markup: true,
          target_keyword: target_keyword
        }
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Content optimizer error:', error);
    
    const errorResponse = {
      error: {
        code: 'CONTENT_OPTIMIZATION_FAILED',
        message: error.message
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
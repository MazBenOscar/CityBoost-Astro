// Enhanced Content Optimizer v2 with Claude Sonnet 4
// Features: Advanced SEO analysis, competitor insights, real-time optimization

interface OptimizationRequest {
  article_id: string;
  optimization_type?: 'quick' | 'comprehensive' | 'competitive';
  target_competitors?: string[];
  focus_keywords?: string[];
  business_context?: {
    industry?: string;
    location?: string;
    target_audience?: string;
  };
}

// AI Models Configuration (2025 API)
const AI_MODELS = {
  opus4_latest: 'claude-opus-4-1-20250805', // Latest for most comprehensive analysis
  opus4: 'claude-opus-4-20250514', // For comprehensive analysis
  sonnet4: 'claude-sonnet-4-20250514' // Claude Sonnet 4 (2025) for quick optimizations
};

// Enhanced SEO analysis metrics
function calculateAdvancedSEOScore(article: any, analysis: any) {
  let score = 0;
  const factors = [];

  // Content Quality Factors (40 points)
  const wordCount = article.content?.split(/\s+/).length || 0;
  if (wordCount >= 1500) { score += 15; factors.push('✓ Comprehensive length'); }
  else if (wordCount >= 1000) { score += 10; factors.push('✓ Good length'); }
  else { factors.push('⚠ Content too short'); }

  const headingsCount = (article.content?.match(/^#{1,6}/gm) || []).length;
  if (headingsCount >= 4) { score += 10; factors.push('✓ Well-structured'); }
  else { factors.push('⚠ Needs more headings'); }

  const listsCount = (article.content?.match(/^[\*\-\+]\s|^\d+\.\s/gm) || []).length;
  if (listsCount >= 3) { score += 8; factors.push('✓ Good use of lists'); }
  
  const linksCount = (article.content?.match(/\[.*?\]\(.*?\)/g) || []).length;
  if (linksCount >= 3) { score += 7; factors.push('✓ Good linking'); }

  // Technical SEO Factors (30 points)
  if (article.title && article.title.length <= 60) { 
    score += 8; 
    factors.push('✓ Optimal title length'); 
  }
  
  if (article.meta_description && article.meta_description.length <= 160) { 
    score += 8; 
    factors.push('✓ Good meta description'); 
  }
  
  if (article.featured_image) { 
    score += 7; 
    factors.push('✓ Has featured image'); 
  }
  
  if (article.slug && !article.slug.includes('_')) { 
    score += 7; 
    factors.push('✓ SEO-friendly URL'); 
  }

  // Keyword Optimization (20 points)
  const targetKeyword = analysis.target_keyword?.toLowerCase() || '';
  if (targetKeyword) {
    const titleHasKeyword = article.title?.toLowerCase().includes(targetKeyword);
    const contentHasKeyword = article.content?.toLowerCase().includes(targetKeyword);
    
    if (titleHasKeyword) { score += 8; factors.push('✓ Keyword in title'); }
    if (contentHasKeyword) { score += 6; factors.push('✓ Keyword in content'); }
    
    // Check keyword density (2-4% is optimal)
    if (contentHasKeyword) {
      const keywordCount = (article.content?.toLowerCase().split(targetKeyword).length - 1) || 0;
      const density = (keywordCount / wordCount) * 100;
      if (density >= 1 && density <= 4) {
        score += 6;
        factors.push('✓ Good keyword density');
      }
    }
  }

  // User Experience Factors (10 points)
  const avgWordsPerSentence = wordCount / ((article.content?.split(/[.!?]+/).length || 1) - 1);
  if (avgWordsPerSentence <= 20) { score += 5; factors.push('✓ Good readability'); }
  
  if (article.excerpt && article.excerpt.length >= 120) { 
    score += 5; 
    factors.push('✓ Compelling excerpt'); 
  }

  return { score: Math.min(score, 100), factors };
}

// Enhanced prompting for Sonnet 4
function generateOptimizationPrompt(article: any, analysis: any, optimizationType: string) {
  const baseContext = `
ARTICLE TO OPTIMIZE:
Title: "${article.title}"
Meta Description: ${article.meta_description || 'None provided'}
Excerpt: ${article.excerpt || 'None provided'}
Word Count: ${article.content?.split(/\s+/).length || 0}
Target Keyword: "${analysis.target_keyword || 'Not specified'}"

CONTENT PREVIEW:
${article.content?.substring(0, 3000)}...
`;

  if (optimizationType === 'comprehensive') {
    return `You are an expert SEO consultant and content strategist. Perform a comprehensive optimization analysis of this blog article.

${baseContext}

COMPREHENSIVE ANALYSIS REQUIRED:

1. **Content Quality Assessment**
   - Evaluate content depth, value, and expertise (E-A-T)
   - Assess readability and user engagement potential
   - Identify content gaps and improvement opportunities

2. **Technical SEO Analysis**
   - Title tag optimization (50-60 characters)
   - Meta description optimization (150-160 characters)
   - URL structure and slug optimization
   - Internal linking opportunities

3. **Keyword Strategy**
   - Primary keyword integration and density
   - Semantic keyword opportunities
   - Long-tail keyword suggestions
   - Competitor keyword analysis

4. **Content Structure Optimization**
   - Heading hierarchy (H1, H2, H3) improvements
   - Content flow and logical organization
   - Featured snippets optimization opportunities

5. **User Experience Enhancements**
   - Readability improvements
   - Call-to-action optimization
   - Mobile-first considerations

PROVIDE DETAILED JSON RESPONSE:
{
  "overall_seo_score": <number 0-100>,
  "optimized_title": "<improved title with primary keyword>",
  "optimized_meta_description": "<150-160 chars, compelling and keyword-rich>",
  "optimized_slug": "<seo-friendly-url-slug>",
  "content_improvements": {
    "structural_changes": ["<specific heading improvements>", ...],
    "content_additions": ["<missing information to add>", ...],
    "readability_fixes": ["<specific readability improvements>", ...]
  },
  "keyword_strategy": {
    "primary_keyword_density": "<current vs recommended>",
    "semantic_keywords": ["<related keywords to include>", ...],
    "long_tail_opportunities": ["<long tail phrases>", ...]
  },
  "technical_seo": {
    "schema_markup": {<enhanced Article schema JSON-LD>},
    "internal_links": ["<internal link suggestions>", ...],
    "image_optimization": ["<image SEO recommendations>", ...]
  },
  "content_quality_score": <number 0-100>,
  "readability_score": <number 0-100>,
  "recommendations_priority": [
    {"change": "<specific change>", "impact": "high|medium|low", "effort": "high|medium|low"},
    ...
  ]
}`;
  } else if (optimizationType === 'competitive') {
    return `You are an expert competitive SEO analyst. Analyze this article and provide competitive optimization recommendations.

${baseContext}

COMPETITIVE ANALYSIS FOCUS:

1. **Content Differentiation**
   - Identify unique angles and perspectives to stand out
   - Suggest content that competitors likely don't cover
   - Recommend depth and expertise demonstrations

2. **Keyword Competition Strategy**
   - Analyze keyword difficulty and opportunities
   - Suggest less competitive but valuable variations
   - Identify semantic keyword gaps

3. **Content Superiority**
   - Ways to make this content more comprehensive
   - Additional value propositions to include
   - Expert insights and data to incorporate

PROVIDE JSON RESPONSE:
{
  "competitive_score": <number 0-100>,
  "differentiation_opportunities": ["<unique angles>", ...],
  "keyword_gaps": ["<less competitive keywords>", ...],
  "content_enhancements": ["<ways to make content superior>", ...],
  "competitive_advantages": ["<unique value propositions>", ...],
  "market_positioning": "<how to position this content uniquely>"
}`;
  } else {
    // Quick optimization
    return `You are an SEO expert providing quick, high-impact optimizations for this blog article.

${baseContext}

QUICK OPTIMIZATION FOCUS:
- Title and meta description improvements
- Critical keyword integration issues
- Most important structural changes
- High-impact technical SEO fixes

Provide JSON response with top 5 highest-impact, easiest-to-implement improvements:

{
  "quick_seo_score": <number 0-100>,
  "optimized_title": "<improved title>",
  "optimized_meta_description": "<150-160 chars>",
  "top_5_improvements": [
    {"change": "<specific change>", "impact": "high", "minutes_to_fix": <number>},
    ...
  ]
}`;
  }
}

// Enhanced retry logic with better error handling
async function makeClaudeRequest(config: any, retries = 3): Promise<Response> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', config);

      if (response.ok) {
        return response;
      }

      if (response.status === 429) {
        // Rate limited - wait longer
        const delay = Math.min(Math.pow(2, attempt) * 2000, 30000);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      if (response.status >= 500 && attempt < retries) {
        // Server error - retry with exponential backoff
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      const errorText = await response.text();
      throw new Error(`Claude API error (${response.status}): ${errorText}`);
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
    }
  }
  
  throw new Error('All optimization attempts failed');
}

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
    const requestData: OptimizationRequest = await req.json();
    const {
      article_id,
      optimization_type = 'comprehensive',
      target_competitors = [],
      focus_keywords = [],
      business_context = {}
    } = requestData;

    if (!article_id) {
      throw new Error('article_id is required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const claudeApiKey = Deno.env.get('CLAUDE_API_KEY');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // Get article with comprehensive related data
    const articleResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles?id=eq.${article_id}&select=*,blog_topics(target_keywords,research_data),content_silos(name,slug)`, {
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

    // Enhanced analysis configuration
    const analysisConfig = {
      target_keyword: focus_keywords[0] || 
                     article.blog_topics?.target_keywords?.[0] || 
                     article.title?.split(' ').slice(0, 2).join(' '),
      secondary_keywords: focus_keywords.slice(1) || 
                         article.blog_topics?.target_keywords?.slice(1) || [],
      business_context,
      optimization_type,
      article_stats: {
        word_count: article.content?.split(/\s+/).length || 0,
        current_seo_score: 0
      }
    };

    // Calculate baseline SEO score
    const baselineAnalysis = calculateAdvancedSEOScore(article, analysisConfig);
    analysisConfig.article_stats.current_seo_score = baselineAnalysis.score;

    let optimization_results = {
      baseline_score: baselineAnalysis.score,
      baseline_factors: baselineAnalysis.factors,
      model_used: 'fallback',
      optimization_type,
      improvements: [],
      estimated_score_improvement: 0
    };

    // Enhanced optimization with Claude Sonnet 4
    if (claudeApiKey) {
      try {
        const selectedModel = optimization_type === 'quick' ? AI_MODELS.sonnet4 : 
                          optimization_type === 'comprehensive' ? AI_MODELS.opus4 :
                          AI_MODELS.opus4_latest;
        const optimizationPrompt = generateOptimizationPrompt(article, analysisConfig, optimization_type);
        
        const claudeConfig = {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${claudeApiKey}`,
            'Content-Type': 'application/json',
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: selectedModel,
            max_tokens: optimization_type === 'comprehensive' ? 8192 : 4096,
            messages: [
              {
                role: 'user',
                content: optimizationPrompt
              }
            ],
            temperature: 0.3 // Lower for more consistent SEO recommendations
          })
        };

        const optimizationResponse = await makeClaudeRequest(claudeConfig);
        const optimizationResult = await optimizationResponse.json();
        
        if (optimizationResult.content && optimizationResult.content[0]) {
          try {
            const aiOptimizations = JSON.parse(optimizationResult.content[0].text);
            optimization_results.model_used = selectedModel;
            optimization_results.ai_analysis = aiOptimizations;
            
            // Estimate score improvement based on recommendations
            const recommendationCount = Object.keys(aiOptimizations).length;
            optimization_results.estimated_score_improvement = Math.min(recommendationCount * 3, 30);
            
            // Extract structured improvements
            if (aiOptimizations.recommendations_priority) {
              optimization_results.improvements = aiOptimizations.recommendations_priority;
            } else if (aiOptimizations.top_5_improvements) {
              optimization_results.improvements = aiOptimizations.top_5_improvements;
            }
            
          } catch (parseError) {
            console.log('AI response parsing failed, using text suggestions');
            optimization_results.ai_suggestions_text = optimizationResult.content[0].text;
            optimization_results.model_used = selectedModel + '_text_fallback';
          }
        }
      } catch (error) {
        console.log('Claude optimization failed, using enhanced fallback:', error.message);
        optimization_results.fallback_reason = error.message;
      }
    }

    // Enhanced fallback optimization analysis
    if (!optimization_results.ai_analysis) {
      const content = article.content || '';
      const title = article.title || '';
      const targetKeyword = analysisConfig.target_keyword;
      
      // Comprehensive manual analysis
      const manualAnalysis = {
        title_optimization: title.length > 60 ? 'Shorten title to under 60 characters' : 'Title length is good',
        meta_description_optimization: !article.meta_description ? 
          'Add compelling meta description (150-160 chars)' : 
          article.meta_description.length > 160 ? 'Shorten meta description' : 'Meta description is good',
        keyword_optimization: !content.toLowerCase().includes(targetKeyword.toLowerCase()) ?
          `Include target keyword "${targetKeyword}" in content` : 'Keyword present in content',
        structure_optimization: (content.match(/^#{1,6}/gm) || []).length < 3 ?
          'Add more headings (H2, H3) for better structure' : 'Good heading structure',
        internal_linking: (content.match(/\[.*?\]\(.*?\)/g) || []).length < 2 ?
          'Add more internal links to related content' : 'Good internal linking'
      };

      optimization_results.fallback_analysis = manualAnalysis;
      optimization_results.improvements = Object.entries(manualAnalysis).map(([key, suggestion]) => ({
        category: key.replace(/_/g, ' '),
        suggestion,
        impact: 'medium',
        effort: 'low'
      }));
    }

    // Generate enhanced Schema.org markup
    const enhancedSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': article.title,
      'description': article.meta_description || article.excerpt || `Article about ${article.title}`,
      'author': {
        '@type': 'Organization',
        'name': business_context.organization || article.author || 'Content Team',
        ...(business_context.location && {
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': business_context.location
          }
        })
      },
      'publisher': {
        '@type': 'Organization',
        'name': article.content_silos?.name || business_context.organization || 'Blog Publisher',
        'url': Deno.env.get('SITE_URL') || '/'
      },
      'datePublished': article.created_at,
      'dateModified': article.updated_at,
      'url': `/blog/${article.slug}`,
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': `/blog/${article.slug}`
      },
      'wordCount': analysisConfig.article_stats.word_count,
      'keywords': [
        analysisConfig.target_keyword,
        ...analysisConfig.secondary_keywords
      ].filter(Boolean),
      ...(article.featured_image && {
        'image': {
          '@type': 'ImageObject',
          'url': article.featured_image,
          'width': 1200,
          'height': 630
        }
      })
    };

    // Create comprehensive SEO data update
    const optimized_seo_data = {
      ...article.seo_data,
      baseline_seo_score: optimization_results.baseline_score,
      optimization_type,
      model_used: optimization_results.model_used,
      target_keyword: analysisConfig.target_keyword,
      secondary_keywords: analysisConfig.secondary_keywords,
      word_count: analysisConfig.article_stats.word_count,
      optimization_suggestions: optimization_results.improvements,
      schema_markup: enhancedSchema,
      business_context,
      last_optimization: new Date().toISOString(),
      estimated_score_after_optimization: Math.min(
        optimization_results.baseline_score + optimization_results.estimated_score_improvement,
        100
      ),
      ...(optimization_results.ai_analysis && {
        ai_analysis: optimization_results.ai_analysis
      })
    };

    // Update article with optimization data
    const updateResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles?id=eq.${article_id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        seo_data: optimized_seo_data,
        status: optimization_type === 'comprehensive' ? 'optimized' : article.status,
        updated_at: new Date().toISOString()
      })
    });

    if (!updateResponse.ok) {
      const errorText = await updateResponse.text();
      throw new Error(`Failed to update article with optimization data: ${errorText}`);
    }

    const optimizedArticle = await updateResponse.json();

    return new Response(JSON.stringify({
      data: {
        message: `Article optimized successfully using ${optimization_results.model_used}`,
        article: optimizedArticle[0],
        optimization_results: {
          baseline_score: optimization_results.baseline_score,
          estimated_improved_score: optimized_seo_data.estimated_score_after_optimization,
          score_improvement: optimization_results.estimated_score_improvement,
          optimization_type,
          model_used: optimization_results.model_used,
          improvements_count: optimization_results.improvements.length,
          business_customized: Object.keys(business_context).length > 0
        },
        recommendations: optimization_results.improvements,
        schema_markup: enhancedSchema
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Enhanced content optimizer error:', error);
    
    const errorResponse = {
      error: {
        code: 'ENHANCED_OPTIMIZATION_FAILED',
        message: error.message,
        timestamp: new Date().toISOString()
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
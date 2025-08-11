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
    const { topic_id } = await req.json();

    if (!topic_id) {
      throw new Error('topic_id is required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const claudeApiKey = Deno.env.get('CLAUDE_API_KEY');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // Get topic with silo information
    const topicResponse = await fetch(`${supabaseUrl}/rest/v1/blog_topics?id=eq.${topic_id}&select=*,content_silos(name,slug)`, {
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey
      }
    });

    if (!topicResponse.ok) {
      throw new Error('Failed to fetch topic details');
    }

    const topics = await topicResponse.json();
    if (topics.length === 0) {
      throw new Error('Topic not found');
    }

    const topic = topics[0];
    
    if (topic.status !== 'ready') {
      throw new Error('Topic must be researched first (status should be "ready")');
    }

    let article_content = '';
    let excerpt = '';
    let meta_description = '';
    let seo_data = {};

    // Generate content with Claude API (if available)
    if (claudeApiKey) {
      try {
        const research_info = topic.research_data?.perplexity_research || 
                           topic.research_data?.basic_research?.research_notes || 
                           'No specific research data available';
        
        const content_prompt = `${topic.ai_prompt}

Research Context:
${research_info}

Target Keywords: ${topic.target_keywords?.join(', ') || topic.title}

Content Outline:
${JSON.stringify(topic.content_outline, null, 2)}

Requirements:
- Write in a professional, engaging tone
- Include practical, actionable advice
- Use headings and subheadings for better readability
- Include relevant statistics and insights from the research
- End with a clear call-to-action
- Optimize for SEO while maintaining readability
- Target word count: 1200-1800 words

Please write the complete blog post in markdown format.`;

        const contentResponse = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${claudeApiKey}`,
            'Content-Type': 'application/json',
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: 'claude-3-sonnet-20240229',
            max_tokens: 4000,
            messages: [
              {
                role: 'user',
                content: content_prompt
              }
            ],
            temperature: 0.7
          })
        });

        if (contentResponse.ok) {
          const contentResult = await contentResponse.json();
          if (contentResult.content && contentResult.content[0]) {
            article_content = contentResult.content[0].text;
            
            // Extract excerpt from first paragraph
            const paragraphs = article_content.split('\n\n').filter(p => p.trim() && !p.startsWith('#'));
            excerpt = paragraphs[0]?.substring(0, 200) + '...' || `Comprehensive guide to ${topic.title}`;
            
            // Generate meta description
            meta_description = `${topic.title} - ${excerpt.substring(0, 120)}...`;
            
            // Basic SEO data
            seo_data = {
              target_keyword: topic.target_keywords?.[0] || topic.title,
              secondary_keywords: topic.target_keywords?.slice(1, 6) || [],
              word_count: article_content.split(' ').length,
              headings_count: (article_content.match(/^#{1,6}/gm) || []).length,
              generated_at: new Date().toISOString()
            };
          }
        }
      } catch (error) {
        console.log('Claude API unavailable, generating basic content:', error.message);
      }
    }

    // Fallback content generation if API unavailable
    if (!article_content) {
      const outline = topic.content_outline;
      article_content = `# ${topic.title}

${outline?.introduction || `Introduction to ${topic.title}`}

## Overview

${topic.title} is an essential topic that deserves comprehensive coverage. In this article, we'll explore the key aspects, best practices, and actionable insights.

## Key Points

${outline?.main_sections?.map(section => `### ${section.heading}

${section.key_points?.map(point => `- ${point}`).join('\n') || 'Key information about this section.'}`).join('\n\n') || '### Important Considerations\n\nThis section covers the essential aspects you need to know.'}

## Conclusion

${outline?.conclusion || `In conclusion, ${topic.title} requires careful consideration and proper implementation.`}

${outline?.call_to_action || 'Contact our experts for personalized guidance and support.'}`;
      
      excerpt = `Comprehensive guide to ${topic.title}. Learn best practices, key insights, and actionable strategies.`;
      meta_description = `${topic.title} guide - Expert insights, best practices, and actionable advice for success.`;
      
      seo_data = {
        target_keyword: topic.target_keywords?.[0] || topic.title,
        secondary_keywords: topic.target_keywords?.slice(1, 6) || [],
        word_count: article_content.split(' ').length,
        content_type: 'basic_template',
        generated_at: new Date().toISOString()
      };
    }

    // Create slug from title
    const slug = topic.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    // Create blog article
    const articleData = {
      title: topic.title,
      slug: slug,
      status: 'draft',
      topic_id: topic.id,
      silo_id: topic.silo_id,
      content: article_content,
      excerpt: excerpt,
      meta_description: meta_description,
      author: 'AI Content Generator',
      seo_data: seo_data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // Insert article into database
    const insertResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(articleData)
    });

    if (!insertResponse.ok) {
      throw new Error('Failed to create blog article');
    }

    const createdArticle = await insertResponse.json();

    // Update topic status to completed
    await fetch(`${supabaseUrl}/rest/v1/blog_topics?id=eq.${topic_id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        status: 'completed',
        updated_at: new Date().toISOString()
      })
    });

    return new Response(JSON.stringify({
      data: {
        message: 'Article drafted successfully',
        article: createdArticle[0],
        content_stats: {
          word_count: seo_data.word_count,
          has_claude_content: !!claudeApiKey,
          silo: topic.content_silos?.name || 'Unknown'
        }
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Content drafter error:', error);
    
    const errorResponse = {
      error: {
        code: 'CONTENT_DRAFTING_FAILED',
        message: error.message
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
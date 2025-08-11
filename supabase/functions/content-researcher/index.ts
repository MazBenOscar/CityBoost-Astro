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
    const perplexityApiKey = Deno.env.get('PERPLEXITY_API_KEY');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // Get topic details
    const topicResponse = await fetch(`${supabaseUrl}/rest/v1/blog_topics?id=eq.${topic_id}&select=*`, {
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
    let research_data = topic.research_data || {};

    // Research with Perplexity API (if available)
    if (perplexityApiKey) {
      try {
        const researchPrompt = `Research comprehensive information about "${topic.title}" for an SEO-optimized blog post. Include:
        - Current industry trends and statistics with sources
        - Expert insights and best practices
        - Case studies and real-world examples
        - Common challenges and solutions
        - Recent developments and future outlook
        
        Provide detailed information with citations for a ${topic.ai_prompt?.includes('1500') ? '1500' : '1200'}-word article.`;

        const researchResponse = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${perplexityApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'sonar',
            messages: [
              {
                role: 'user',
                content: researchPrompt
              }
            ],
            temperature: 0.3,
            max_tokens: 4000
          })
        });

        if (researchResponse.ok) {
          const researchResult = await researchResponse.json();
          if (researchResult.choices && researchResult.choices[0]) {
            research_data.perplexity_research = researchResult.choices[0].message.content;
            research_data.sources = researchResult.citations || [];
            research_data.research_timestamp = new Date().toISOString();
          }
        }
      } catch (error) {
        console.log('Perplexity API unavailable, using basic research:', error.message);
      }
    }

    // Fallback research data if APIs unavailable
    if (!research_data.perplexity_research) {
      research_data.basic_research = {
        topic_overview: `${topic.title} is an important topic that requires comprehensive coverage.`,
        key_points: [
          'Industry relevance and current trends',
          'Best practices and implementation strategies',
          'Common challenges and effective solutions',
          'Expert recommendations and insights',
          'Future developments and opportunities'
        ],
        research_notes: 'Basic research template - enhance with specific industry knowledge',
        research_timestamp: new Date().toISOString()
      };
    }

    // Update topic status and research data
    const updateResponse = await fetch(`${supabaseUrl}/rest/v1/blog_topics?id=eq.${topic_id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        status: 'ready',
        research_data: research_data,
        updated_at: new Date().toISOString()
      })
    });

    if (!updateResponse.ok) {
      throw new Error('Failed to update topic with research data');
    }

    const updatedTopic = await updateResponse.json();

    return new Response(JSON.stringify({
      data: {
        message: 'Research completed successfully',
        topic: updatedTopic[0],
        research_summary: {
          has_perplexity_data: !!research_data.perplexity_research,
          sources_count: research_data.sources?.length || 0,
          research_timestamp: research_data.research_timestamp
        }
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Content researcher error:', error);
    
    const errorResponse = {
      error: {
        code: 'CONTENT_RESEARCH_FAILED',
        message: error.message
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
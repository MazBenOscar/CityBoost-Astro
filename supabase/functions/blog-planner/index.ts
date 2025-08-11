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
    const { silo_id, topics, location, business_type } = await req.json();

    if (!silo_id || !topics || !Array.isArray(topics)) {
      throw new Error('silo_id and topics array are required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const dataforSeoLogin = Deno.env.get('DATAFORSEO_LOGIN');
    const dataforSeoPassword = Deno.env.get('DATAFORSEO_PASSWORD');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // DataForSEO Authentication
    const dataforSeoAuth = dataforSeoLogin && dataforSeoPassword 
      ? 'Basic ' + btoa(`${dataforSeoLogin}:${dataforSeoPassword}`)
      : null;

    const results = [];
    
    for (const topic of topics) {
      let research_data = {
        keyword_analysis: null,
        competitor_data: null,
        search_volume: null,
        difficulty_score: null,
        related_keywords: [],
        content_gaps: [],
        priority_score: 5
      };

      // Keyword Research with DataForSEO (if available)
      if (dataforSeoAuth) {
        try {
          const keywordPayload = [{
            "keyword": topic.title,
            "location_code": 2840, // USA
            "language_code": "en",
            "device": "desktop"
          }];

          const keywordResponse = await fetch('https://api.dataforseo.com/v3/dataforseo_labs/google/keyword_suggestions/live', {
            method: 'POST',
            headers: {
              'Authorization': dataforSeoAuth,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(keywordPayload)
          });

          if (keywordResponse.ok) {
            const keywordData = await keywordResponse.json();
            if (keywordData.tasks && keywordData.tasks[0] && keywordData.tasks[0].result) {
              const keywords = keywordData.tasks[0].result.slice(0, 20);
              research_data.related_keywords = keywords.map(k => k.keyword || k);
              research_data.search_volume = keywordData.tasks[0].result[0]?.search_volume || 0;
              research_data.difficulty_score = keywordData.tasks[0].result[0]?.keyword_difficulty || 50;
            }
          }
        } catch (error) {
          console.log('DataForSEO API unavailable, using basic planning:', error.message);
        }
      }

      // Calculate priority based on available data
      let priority = 5; // default
      if (research_data.search_volume > 1000) priority += 2;
      if (research_data.difficulty_score < 40) priority += 1;
      if (location && topic.title.toLowerCase().includes(location.toLowerCase())) priority += 1;

      // Create or update blog topic
      const topicData = {
        title: topic.title,
        slug: topic.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        status: 'planned',
        silo_id: silo_id,
        research_data: research_data,
        ai_prompt: `Write a comprehensive ${topic.word_count || 1500}-word blog post about "${topic.title}"${location ? ` for ${location}` : ''}${business_type ? ` targeting ${business_type} businesses` : ''}. Include practical tips, industry insights, and actionable advice.`,
        priority: Math.min(priority, 10),
        target_keywords: [topic.title, ...research_data.related_keywords.slice(0, 5)],
        content_outline: {
          introduction: `Introduction to ${topic.title}`,
          main_sections: [
            { heading: `Understanding ${topic.title}`, key_points: ['Definition', 'Importance', 'Current trends'] },
            { heading: 'Best Practices', key_points: ['Industry standards', 'Expert recommendations', 'Common mistakes'] },
            { heading: 'Implementation Guide', key_points: ['Step-by-step process', 'Tools and resources', 'Measuring success'] },
            { heading: 'Case Studies & Examples', key_points: ['Real-world applications', 'Success stories', 'Lessons learned'] }
          ],
          conclusion: `Summary and next steps for ${topic.title}`,
          call_to_action: 'Contact us for expert guidance'
        }
      };

      // Insert into database
      const insertResponse = await fetch(`${supabaseUrl}/rest/v1/blog_topics`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${serviceKey}`,
          'apikey': serviceKey,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(topicData)
      });

      if (insertResponse.ok) {
        const insertedTopic = await insertResponse.json();
        results.push(insertedTopic[0]);
      } else {
        console.error('Failed to insert topic:', await insertResponse.text());
        results.push({ error: `Failed to create topic: ${topic.title}` });
      }
    }

    return new Response(JSON.stringify({
      data: {
        message: `Successfully planned ${results.filter(r => !r.error).length} topics`,
        topics: results,
        silo_id: silo_id
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Blog planner error:', error);
    
    const errorResponse = {
      error: {
        code: 'BLOG_PLANNING_FAILED',
        message: error.message
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
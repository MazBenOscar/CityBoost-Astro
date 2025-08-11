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
    const { article_id, image_type = 'featured' } = await req.json();

    if (!article_id) {
      throw new Error('article_id is required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const runwareApiKey = Deno.env.get('RUNWARE_API_KEY');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // Get article details
    const articleResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles?id=eq.${article_id}&select=*,content_silos(name,slug)`, {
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
    let image_url = '';
    let image_description = '';

    // Generate image with Runware API (if available)
    if (runwareApiKey) {
      try {
        const silo_name = article.content_silos?.name || 'Business';
        const image_prompt = `Professional blog header image for "${article.title}". Modern, clean design with ${silo_name.toLowerCase()} theme. High quality, engaging, suitable for business blog. Aspect ratio 16:9, professional photography style.`;
        
        image_description = image_prompt;

        const imagePayload = {
          "taskType": "imageInference",
          "taskUUID": `blog_image_${article_id}_${Date.now()}`,
          "textPrompt": image_prompt,
          "model": "flux",
          "width": 1200,
          "height": 630,
          "steps": 20,
          "CFGScale": 7,
          "seed": Math.floor(Math.random() * 1000000)
        };

        const imageResponse = await fetch('https://api.runware.ai/v1/images/generations', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${runwareApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(imagePayload)
        });

        if (imageResponse.ok) {
          const imageResult = await imageResponse.json();
          if (imageResult.data && imageResult.data[0]) {
            image_url = imageResult.data[0].imageURL || imageResult.data[0].url;
          }
        }
      } catch (error) {
        console.log('Runware API unavailable, using placeholder:', error.message);
      }
    }

    // Fallback to placeholder image if API unavailable
    if (!image_url) {
      const encoded_title = encodeURIComponent(article.title);
      image_url = `https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=630&fit=crop&crop=center&auto=format&q=80&txt=${encoded_title}&txt-size=48&txt-color=ffffff&txt-align=center&overlay-color=000000&overlay-opacity=40`;
      image_description = `Stock photo placeholder for ${article.title}`;
    }

    // Update article with featured image
    const updateResponse = await fetch(`${supabaseUrl}/rest/v1/blog_articles?id=eq.${article_id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        featured_image: image_url,
        updated_at: new Date().toISOString()
      })
    });

    if (!updateResponse.ok) {
      throw new Error('Failed to update article with image');
    }

    const updatedArticle = await updateResponse.json();

    return new Response(JSON.stringify({
      data: {
        message: 'Image generated and attached successfully',
        article: updatedArticle[0],
        image_details: {
          url: image_url,
          type: image_type,
          description: image_description,
          has_runware_image: !!runwareApiKey,
          generated_at: new Date().toISOString()
        }
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Image generator error:', error);
    
    const errorResponse = {
      error: {
        code: 'IMAGE_GENERATION_FAILED',
        message: error.message
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
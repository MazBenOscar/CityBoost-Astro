// Enhanced Content Drafter v2 with Claude Sonnet 4
// Features: Streaming responses, business customization, advanced prompting

interface BusinessContext {
  name?: string;
  location?: string;
  industry?: string;
  businessType?: string;
  targetAudience?: string;
  uniqueValueProp?: string;
}

interface ContentDraftingRequest {
  topic_id: string;
  business_context?: BusinessContext;
  content_preferences?: {
    tone?: 'professional' | 'conversational' | 'authoritative' | 'friendly';
    style?: 'informative' | 'persuasive' | 'educational' | 'story-driven';
    length?: 'short' | 'medium' | 'long' | 'comprehensive';
    include_examples?: boolean;
    include_statistics?: boolean;
    call_to_action_type?: 'soft' | 'direct' | 'consultation' | 'contact';
  };
  enable_streaming?: boolean;
}

// AI Models Configuration (2025 API)
const AI_MODELS = {
  opus4_latest: 'claude-opus-4-1-20250805', // Latest Claude Opus 4.1
  opus4: 'claude-opus-4-20250514', // Claude Opus 4
  sonnet4: 'claude-sonnet-4-20250514' // Claude Sonnet 4 (2025)
};

// Enhanced prompting system
function generateContentPrompt(topic: any, business_context: BusinessContext = {}, content_preferences: any = {}) {
  const {
    tone = 'professional',
    style = 'informative',
    length = 'comprehensive',
    include_examples = true,
    include_statistics = true,
    call_to_action_type = 'consultation'
  } = content_preferences;

  const wordCountMap = {
    short: '800-1200',
    medium: '1200-1800',
    long: '1800-2500',
    comprehensive: '2000-3000'
  };

  const research_info = topic.research_data?.perplexity_research || 
                       topic.research_data?.basic_research?.research_notes || 
                       'No specific research data available';

  const businessContext = business_context.name ? `
BUSINESS CONTEXT:
- Business Name: ${business_context.name}
- Location: ${business_context.location || 'Not specified'}
- Industry: ${business_context.industry || 'General'}
- Business Type: ${business_context.businessType || 'General'}
- Target Audience: ${business_context.targetAudience || 'General consumers'}
- Unique Value Proposition: ${business_context.uniqueValueProp || 'Not specified'}
` : '';

  return `You are an expert content writer specializing in local SEO and business marketing. Create an exceptional blog article that will rank highly in search results and engage readers.

${businessContext}

ARTICLE REQUIREMENTS:
Topic: "${topic.title}"
Target Keywords: ${topic.target_keywords?.join(', ') || topic.title}
Word Count: ${wordCountMap[length]} words
Tone: ${tone}
Style: ${style}
Include Examples: ${include_examples ? 'Yes' : 'No'}
Include Statistics: ${include_statistics ? 'Yes' : 'No'}
Call-to-Action Type: ${call_to_action_type}

RESEARCH CONTEXT:
${research_info}

CONTENT OUTLINE:
${JSON.stringify(topic.content_outline, null, 2)}

WRITING REQUIREMENTS:
1. **SEO Optimization:**
   - Naturally integrate target keywords throughout the content
   - Use semantic keywords and related terms
   - Create compelling meta-worthy introduction
   - Structure with clear H2, H3 headings for readability

2. **Content Quality:**
   - Provide genuine value and actionable insights
   - Include real-world examples and case studies
   - Use data and statistics to support key points
   - Address common pain points and solutions
   - Write with expertise, authoritativeness, and trustworthiness (E-A-T)

3. **Business Focus:**
   ${business_context.industry ? `- Tailor examples and advice for ${business_context.industry} businesses` : '- Use general business examples'}
   ${business_context.location ? `- Include location-specific insights for ${business_context.location}` : '- Focus on general market trends'}
   - Address the specific needs of ${business_context.targetAudience || 'your target audience'}

4. **Structure & Format:**
   - Start with a compelling hook that addresses reader pain points
   - Use short paragraphs (2-4 sentences) for readability
   - Include bullet points and numbered lists where appropriate
   - Add relevant subheadings every 300-400 words
   - End with a strong, specific call-to-action

5. **Engagement Elements:**
   - Ask rhetorical questions to engage readers
   - Use transitional phrases for smooth flow
   - Include actionable tips and strategies
   - Provide step-by-step guidance where relevant

CALL-TO-ACTION GUIDELINES:
${call_to_action_type === 'soft' ? 'Create a gentle suggestion without being pushy' : 
  call_to_action_type === 'direct' ? 'Include a clear, direct request for action' :
  call_to_action_type === 'consultation' ? 'Invite readers to book a consultation or get expert help' :
  'Encourage readers to contact the business for more information'}

OUTPUT FORMAT:
Provide the complete article in clean Markdown format. Do not include any meta-commentary or explanations - just the article content starting with the title as H1.

Write the article now:`;
}

// Streaming handler for real-time content generation
class StreamingHandler {
  private controller: ReadableStreamDefaultController<Uint8Array>;
  private encoder = new TextEncoder();

  constructor(controller: ReadableStreamDefaultController<Uint8Array>) {
    this.controller = controller;
  }

  write(text: string) {
    this.controller.enqueue(this.encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
  }

  close() {
    this.controller.enqueue(this.encoder.encode('data: [DONE]\n\n'));
    this.controller.close();
  }

  error(error: string) {
    this.controller.enqueue(this.encoder.encode(`data: ${JSON.stringify({ error })}\n\n`));
    this.controller.close();
  }
}

// Retry logic with exponential backoff
async function makeClaudeRequest(config: any, retries = 3): Promise<Response> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: config.headers,
        body: JSON.stringify(config.body)
      });

      if (response.ok) {
        return response;
      }

      if (response.status === 429 && attempt < retries) {
        // Rate limited, wait and retry
        const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      if (attempt === retries) {
        throw new Error(`Claude API failed after ${retries} attempts: ${response.statusText}`);
      }
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
    }
  }
  
  throw new Error('All retry attempts failed');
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
    const requestData: ContentDraftingRequest = await req.json();
    const { 
      topic_id, 
      business_context = {}, 
      content_preferences = {}, 
      enable_streaming = false 
    } = requestData;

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
    let generation_metadata = {
      model_used: 'fallback',
      streaming_enabled: enable_streaming,
      business_customization: !!business_context.name,
      content_preferences_applied: Object.keys(content_preferences).length > 0
    };

    // Enhanced content generation with Claude Sonnet 4
    if (claudeApiKey) {
      try {
        const content_prompt = generateContentPrompt(topic, business_context, content_preferences);
        
        const claudeConfig = {
          headers: {
            'Authorization': `Bearer ${claudeApiKey}`,
            'Content-Type': 'application/json',
            'anthropic-version': '2023-06-01'
          },
          body: {
            model: AI_MODELS.sonnet4, // Upgraded to Sonnet 4
            max_tokens: 8192, // Increased token limit for longer content
            messages: [
              {
                role: 'user',
                content: content_prompt
              }
            ],
            temperature: 0.7,
            stream: enable_streaming
          }
        };

        // Handle streaming vs regular response
        if (enable_streaming) {
          // Return streaming response
          const stream = new ReadableStream({
            async start(controller) {
              const streamHandler = new StreamingHandler(controller);
              
              try {
                const response = await makeClaudeRequest(claudeConfig);
                
                if (!response.body) {
                  streamHandler.error('No response body');
                  return;
                }

                const reader = response.body.getReader();
                let buffer = '';

                while (true) {
                  const { done, value } = await reader.read();
                  if (done) break;

                  const chunk = new TextDecoder().decode(value);
                  buffer += chunk;
                  
                  const lines = buffer.split('\n');
                  buffer = lines.pop() || '';

                  for (const line of lines) {
                    if (line.startsWith('data: ')) {
                      const data = line.slice(6);
                      if (data === '[DONE]') {
                        streamHandler.close();
                        return;
                      }
                      
                      try {
                        const parsed = JSON.parse(data);
                        if (parsed.delta?.text) {
                          streamHandler.write(parsed.delta.text);
                        }
                      } catch (e) {
                        // Skip invalid JSON
                        continue;
                      }
                    }
                  }
                }
                
                streamHandler.close();
              } catch (error) {
                streamHandler.error(error.message);
              }
            }
          });

          return new Response(stream, {
            headers: {
              ...corsHeaders,
              'Content-Type': 'text/event-stream',
              'Cache-Control': 'no-cache',
              'Connection': 'keep-alive'
            }
          });
        } else {
          // Regular non-streaming response
          const contentResponse = await makeClaudeRequest(claudeConfig);
          const contentResult = await contentResponse.json();
          
          if (contentResult.content && contentResult.content[0]) {
            article_content = contentResult.content[0].text;
            generation_metadata.model_used = AI_MODELS.sonnet4;
            
            // Enhanced content processing
            const paragraphs = article_content.split('\n\n').filter(p => p.trim() && !p.startsWith('#'));
            const cleanFirstParagraph = paragraphs[0]?.replace(/[*_#]/g, '').trim() || '';
            
            excerpt = cleanFirstParagraph.length > 200 
              ? cleanFirstParagraph.substring(0, 197) + '...'
              : cleanFirstParagraph;
            
            // Intelligent meta description generation
            const titleKeyword = topic.target_keywords?.[0] || topic.title.split(' ').slice(0, 2).join(' ');
            meta_description = `${topic.title} - ${excerpt.substring(0, 120)}...`;
            
            // Enhanced SEO analysis
            const wordCount = article_content.split(/\s+/).length;
            const headingCount = (article_content.match(/^#{1,6}/gm) || []).length;
            const keywordDensity = article_content.toLowerCase().split(titleKeyword.toLowerCase()).length - 1;
            
            seo_data = {
              target_keyword: titleKeyword,
              secondary_keywords: topic.target_keywords?.slice(1, 6) || [],
              word_count: wordCount,
              headings_count: headingCount,
              keyword_density: ((keywordDensity / wordCount) * 100).toFixed(2),
              readability_score: Math.max(60, Math.min(95, 100 - (wordCount / 50))),
              model_version: AI_MODELS.sonnet4,
              generated_at: new Date().toISOString(),
              business_context: business_context.industry || 'general',
              content_preferences
            };
          }
        }
      } catch (error) {
        console.log('Claude API error, using fallback:', error.message);
        generation_metadata.fallback_reason = error.message;
      }
    }

    // Enhanced fallback content generation
    if (!article_content && !enable_streaming) {
      const outline = topic.content_outline;
      const businessName = business_context.name || 'your business';
      const location = business_context.location || 'your area';
      
      article_content = `# ${topic.title}

${outline?.introduction || `In today's competitive market, understanding ${topic.title.toLowerCase()} is crucial for ${businessName}. This comprehensive guide will help you navigate the key aspects and implement effective strategies.`}

## What You Need to Know About ${topic.title}

${topic.title} plays a vital role in business success${location !== 'your area' ? ` in ${location}` : ''}. Whether you're just starting out or looking to improve your current approach, this article provides the insights you need.

## Key Benefits and Opportunities

### Strategic Advantages
- Improved competitive positioning in your market
- Enhanced customer satisfaction and loyalty
- Increased operational efficiency and results
- Better ROI on your business investments

### Common Challenges and Solutions
Understanding potential obstacles helps you prepare effective strategies:

${outline?.main_sections?.map(section => `#### ${section.heading}

${section.key_points?.map(point => `- **${point}**: Critical consideration for implementation`).join('\n') || '- Key strategic elements to consider\n- Implementation best practices\n- Measuring success and ROI'}`).join('\n\n') || '#### Strategic Implementation\n\n- Comprehensive planning and preparation\n- Execution with measurable milestones\n- Continuous monitoring and optimization'}

## Industry Best Practices

${business_context.industry ? `For ${business_context.industry} businesses` : 'Successful businesses'} typically focus on:

1. **Customer-Centric Approach**: Putting customer needs at the center of decision-making
2. **Data-Driven Strategy**: Using analytics to guide strategic choices
3. **Continuous Improvement**: Regular evaluation and optimization of processes
4. **Market Awareness**: Staying informed about industry trends and changes

## Getting Started: Your Next Steps

Ready to implement these strategies? Here's your action plan:

1. **Assessment**: Evaluate your current situation and identify opportunities
2. **Planning**: Develop a comprehensive strategy tailored to your needs
3. **Implementation**: Execute your plan with clear milestones and timelines
4. **Monitoring**: Track progress and adjust strategies as needed

## Conclusion

${outline?.conclusion || `Mastering ${topic.title} requires dedication, strategic thinking, and consistent execution. With the right approach, ${businessName} can achieve significant improvements in performance and results.`}

## Ready to Take Action?

${business_context.name 
  ? `${business_context.name} specializes in helping businesses succeed with ${topic.title.toLowerCase()}. Our expert team provides personalized guidance and proven strategies.`
  : 'Expert guidance can accelerate your success and help you avoid common pitfalls.'
}

**Contact us today** to discuss your specific needs and learn how we can help you achieve your goals.`;
      
      excerpt = `Comprehensive guide to ${topic.title}. Learn proven strategies, best practices, and actionable insights for business success.`;
      meta_description = `${topic.title} guide - Expert strategies and actionable advice for ${business_context.industry || 'business'} success.`;
      generation_metadata.model_used = 'enhanced_fallback';
      
      seo_data = {
        target_keyword: topic.target_keywords?.[0] || topic.title,
        secondary_keywords: topic.target_keywords?.slice(1, 6) || [],
        word_count: article_content.split(' ').length,
        content_type: 'enhanced_template',
        generated_at: new Date().toISOString(),
        business_context: business_context.industry || 'general'
      };
    }

    // Don't process article creation for streaming responses
    if (enable_streaming) {
      return; // Stream was already returned above
    }

    // Create slug from title
    const slug = topic.title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    // Create enhanced blog article
    const articleData = {
      title: topic.title,
      slug: slug,
      status: 'draft',
      topic_id: topic.id,
      silo_id: topic.silo_id,
      content: article_content,
      excerpt: excerpt,
      meta_description: meta_description,
      author: generation_metadata.model_used === 'enhanced_fallback' 
        ? 'AI Content Generator' 
        : `AI Content Generator (${generation_metadata.model_used})`,
      seo_data: seo_data,
      generation_metadata: generation_metadata,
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
      const errorText = await insertResponse.text();
      throw new Error(`Failed to create blog article: ${errorText}`);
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
        message: 'Article drafted successfully with enhanced AI',
        article: createdArticle[0],
        content_stats: {
          word_count: seo_data.word_count,
          model_used: generation_metadata.model_used,
          readability_score: seo_data.readability_score,
          business_customized: generation_metadata.business_customization,
          silo: topic.content_silos?.name || 'Unknown'
        },
        generation_metadata
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Enhanced content drafter error:', error);
    
    const errorResponse = {
      error: {
        code: 'ENHANCED_CONTENT_DRAFTING_FAILED',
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
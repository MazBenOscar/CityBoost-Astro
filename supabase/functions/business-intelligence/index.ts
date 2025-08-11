// Business Intelligence Function
// AI-powered local business customization and market analysis

interface BusinessIntelligenceRequest {
  business_context: {
    name: string;
    industry: string;
    location: string;
    target_audience?: string;
    business_size?: 'micro' | 'small' | 'medium' | 'large';
    business_type?: 'b2b' | 'b2c' | 'both';
    unique_value_prop?: string;
    current_challenges?: string[];
    goals?: string[];
  };
  analysis_type: 'market_analysis' | 'competitor_insights' | 'content_strategy' | 'local_optimization' | 'comprehensive';
  content_silos?: string[];
}

// AI Model Configuration (2025 API)
const AI_MODELS = {
  opus4_latest: 'claude-opus-4-1-20250805', // Latest for most comprehensive analysis
  opus4: 'claude-opus-4-20250514', // For comprehensive business intelligence
  sonnet4: 'claude-sonnet-4-20250514', // Claude Sonnet 4 (2025)
  perplexity_sonar: 'sonar' // Simplified Perplexity model reference
};

// Enhanced business intelligence prompting
function generateBusinessIntelligencePrompt(request: BusinessIntelligenceRequest) {
  const { business_context, analysis_type } = request;
  
  const baseContext = `
BUSINESS PROFILE:
Name: ${business_context.name}
Industry: ${business_context.industry}
Location: ${business_context.location}
Target Audience: ${business_context.target_audience || 'General consumers'}
Business Size: ${business_context.business_size || 'small'}
Business Type: ${business_context.business_type || 'b2c'}
Unique Value Proposition: ${business_context.unique_value_prop || 'Not specified'}
Current Challenges: ${business_context.current_challenges?.join(', ') || 'Not specified'}
Goals: ${business_context.goals?.join(', ') || 'Business growth'}
`;

  switch (analysis_type) {
    case 'market_analysis':
      return `You are a market research expert specializing in local business analysis. Analyze the market opportunity for this business.

${baseContext}

MARKET ANALYSIS REQUIREMENTS:

1. **Local Market Conditions**
   - Market size and growth trends in ${business_context.location}
   - Demographic analysis for target audience
   - Economic factors affecting ${business_context.industry}
   - Seasonal trends and opportunities

2. **Industry Landscape**
   - Industry growth rate and market maturity
   - Key market drivers and challenges
   - Regulatory considerations for ${business_context.industry}
   - Technology trends affecting the industry

3. **Target Audience Analysis**
   - Customer demographics and psychographics
   - Buying behavior and decision-making process
   - Pain points and unmet needs
   - Digital engagement preferences

4. **Opportunity Assessment**
   - Market gaps and underserved segments
   - Growth opportunities specific to ${business_context.location}
   - Potential revenue streams
   - Risk factors and mitigation strategies

PROVIDE COMPREHENSIVE JSON RESPONSE:
{
  "market_analysis": {
    "market_size": "<estimate with rationale>",
    "growth_rate": "<percentage with trend analysis>",
    "key_demographics": {<demographic breakdown>},
    "market_drivers": ["<factor 1>", "<factor 2>", ...],
    "challenges": ["<challenge 1>", "<challenge 2>", ...],
    "seasonal_trends": {<monthly breakdown>}
  },
  "target_audience": {
    "primary_segments": [{
      "segment_name": "<segment>",
      "size_percentage": "<percentage>",
      "characteristics": ["<trait 1>", ...],
      "pain_points": ["<pain 1>", ...],
      "buying_triggers": ["<trigger 1>", ...]
    }],
    "engagement_preferences": {<digital/offline preferences>}
  },
  "opportunities": [
    {
      "opportunity": "<specific opportunity>",
      "potential_impact": "high|medium|low",
      "implementation_difficulty": "high|medium|low",
      "timeline": "<timeframe>",
      "resources_needed": ["<resource 1>", ...]
    }
  ],
  "recommendations": [
    {
      "strategy": "<strategic recommendation>",
      "rationale": "<why this makes sense>",
      "expected_outcome": "<measurable outcome>",
      "priority": "high|medium|low"
    }
  ]
}`;

    case 'competitor_insights':
      return `You are a competitive intelligence specialist. Analyze the competitive landscape for this business.

${baseContext}

COMPETITOR ANALYSIS REQUIREMENTS:

1. **Direct Competitors**
   - Main competitors in ${business_context.location}
   - Their market positioning and value propositions
   - Strengths and weaknesses analysis
   - Pricing strategies and service offerings

2. **Competitive Gaps**
   - Unmet customer needs in the market
   - Service gaps competitors aren't addressing
   - Differentiation opportunities
   - Competitive advantages to leverage

3. **Digital Presence Analysis**
   - Competitors' SEO and content strategies
   - Social media presence and engagement
   - Online reputation and customer reviews
   - Digital marketing approaches

4. **Strategic Insights**
   - Market positioning opportunities
   - Competitive response strategies
   - Partnership possibilities
   - Innovation opportunities

PROVIDE JSON RESPONSE:
{
  "competitive_landscape": {
    "direct_competitors": [
      {
        "name": "<competitor name>",
        "market_share": "<estimated percentage>",
        "strengths": ["<strength 1>", ...],
        "weaknesses": ["<weakness 1>", ...],
        "positioning": "<how they position themselves>"
      }
    ],
    "competitive_intensity": "high|medium|low"
  },
  "differentiation_opportunities": [
    {
      "opportunity": "<specific differentiator>",
      "market_gap": "<what gap it fills>",
      "competitive_advantage": "<why it's hard to replicate>",
      "implementation_strategy": "<how to execute>"
    }
  ],
  "digital_competitive_analysis": {
    "seo_opportunities": ["<keyword gaps>", ...],
    "content_gaps": ["<topic gaps>", ...],
    "social_media_opportunities": ["<platform/strategy gaps>", ...]
  },
  "strategic_recommendations": [
    {
      "strategy": "<competitive strategy>",
      "competitive_response": "<how competitors might react>",
      "success_metrics": ["<metric 1>", ...],
      "timeline": "<implementation timeframe>"
    }
  ]
}`;

    case 'content_strategy':
      return `You are a content strategist specializing in local business marketing. Create a comprehensive content strategy.

${baseContext}
Content Silos to Consider: ${request.content_silos?.join(', ') || 'None specified'}

CONTENT STRATEGY REQUIREMENTS:

1. **Content Pillars and Themes**
   - Industry expertise topics for ${business_context.industry}
   - Local community content for ${business_context.location}
   - Customer education and problem-solving content
   - Business differentiation and value proposition content

2. **Content Types and Formats**
   - Blog posts and articles
   - Video content opportunities
   - Social media content
   - Email marketing content
   - Case studies and testimonials

3. **SEO and Local Search Strategy**
   - Local keyword opportunities
   - Long-tail keyword strategies
   - Google My Business optimization
   - Local landing page strategies

4. **Content Calendar and Distribution**
   - Publishing frequency and timing
   - Seasonal content planning
   - Cross-platform distribution strategy
   - Engagement and community building

PROVIDE JSON RESPONSE:
{
  "content_pillars": [
    {
      "pillar_name": "<theme name>",
      "description": "<what this covers>",
      "target_audience": "<primary audience>",
      "content_percentage": "<percentage of total content>",
      "topics": ["<topic 1>", "<topic 2>", ...],
      "seo_opportunity": "<local SEO benefit>"
    }
  ],
  "content_types": {
    "blog_posts": {
      "frequency": "<posts per month>",
      "word_count_range": "<typical length>",
      "topics": ["<topic 1>", ...]
    },
    "video_content": ["<video type 1>", ...],
    "social_media": {<platform-specific strategies>},
    "email_marketing": ["<email type 1>", ...]
  },
  "local_seo_strategy": {
    "local_keywords": ["<keyword 1>", ...],
    "location_pages": ["<page type 1>", ...],
    "gmb_optimization": ["<strategy 1>", ...],
    "local_content_ideas": ["<idea 1>", ...]
  },
  "content_calendar": {
    "monthly_themes": {<month-by-month breakdown>},
    "seasonal_campaigns": ["<campaign 1>", ...],
    "evergreen_content": ["<topic 1>", ...]
  },
  "success_metrics": [
    {
      "metric": "<specific metric>",
      "target": "<measurable target>",
      "tracking_method": "<how to measure>"
    }
  ]
}`;

    case 'local_optimization':
      return `You are a local SEO and business optimization expert. Provide local market optimization strategies.

${baseContext}

LOCAL OPTIMIZATION REQUIREMENTS:

1. **Local SEO Strategy**
   - Google My Business optimization
   - Local keyword targeting
   - Citation building opportunities
   - Review management strategy

2. **Community Engagement**
   - Local partnership opportunities
   - Community event participation
   - Local sponsorship possibilities
   - Neighborhood networking strategies

3. **Geographic Targeting**
   - Service area optimization
   - Location-specific landing pages
   - Local market penetration strategies
   - Geographic expansion opportunities

4. **Local Competition Analysis**
   - Local competitor strengths/weaknesses
   - Market share opportunities
   - Local pricing strategies
   - Community positioning

PROVIDE JSON RESPONSE:
{
  "local_seo_strategy": {
    "gmb_optimization": ["<optimization 1>", ...],
    "local_keywords": [
      {
        "keyword": "<keyword phrase>",
        "search_volume": "<monthly searches>",
        "competition": "high|medium|low",
        "opportunity_score": "<1-10>"
      }
    ],
    "citation_building": ["<directory 1>", ...],
    "review_strategy": {<review generation and management plan>}
  },
  "community_engagement": {
    "local_partnerships": [
      {
        "partner_type": "<business type>",
        "collaboration_idea": "<specific partnership>",
        "mutual_benefit": "<value for both parties>"
      }
    ],
    "community_events": ["<event type 1>", ...],
    "sponsorship_opportunities": ["<opportunity 1>", ...]
  },
  "geographic_strategy": {
    "primary_service_area": "<defined area>",
    "expansion_opportunities": ["<area 1>", ...],
    "location_pages_needed": ["<page type 1>", ...],
    "local_content_themes": ["<theme 1>", ...]
  },
  "implementation_roadmap": [
    {
      "phase": "<phase name>",
      "timeline": "<duration>",
      "actions": ["<action 1>", ...],
      "resources_needed": ["<resource 1>", ...],
      "success_metrics": ["<metric 1>", ...]
    }
  ]
}`;

    case 'comprehensive':
      return `You are a senior business consultant providing comprehensive business intelligence and strategic guidance.

${baseContext}

COMPREHENSIVE BUSINESS ANALYSIS:

Provide a complete business intelligence report covering:
1. Market analysis and opportunities
2. Competitive landscape assessment
3. Target audience insights
4. Growth strategy recommendations
5. Digital marketing strategy
6. Local market optimization
7. Risk assessment and mitigation
8. 90-day action plan

This should be a strategic document that serves as a business roadmap for the next 6-12 months.

PROVIDE COMPREHENSIVE JSON RESPONSE with all sections detailed.`;

    default:
      return `Analyze the business context and provide general strategic recommendations.`;
  }
}

// Enhanced request handling with multiple AI models
async function makeAIRequest(prompt: string, usePerplexity = false) {
  const claudeApiKey = Deno.env.get('CLAUDE_API_KEY');
  const perplexityApiKey = Deno.env.get('PERPLEXITY_API_KEY');

  if (usePerplexity && perplexityApiKey) {
    // Use Perplexity for real-time market data
    try {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${perplexityApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: AI_MODELS.perplexity_sonar,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 4000
        })
      });

      if (response.ok) {
        const result = await response.json();
        return {
          success: true,
          content: result.choices[0].message.content,
          model: 'perplexity_sonar',
          citations: result.citations || []
        };
      }
    } catch (error) {
      console.log('Perplexity API failed:', error.message);
    }
  }

  // Fallback to Claude Sonnet 4
  if (claudeApiKey) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${claudeApiKey}`,
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: AI_MODELS.opus4_latest, // Use the most advanced model for business intelligence
          max_tokens: 8192,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        })
      });

      if (response.ok) {
        const result = await response.json();
        return {
          success: true,
          content: result.content[0].text,
          model: AI_MODELS.opus4_latest
        };
      }
    } catch (error) {
      console.log('Claude API failed:', error.message);
    }
  }

  return {
    success: false,
    error: 'No AI APIs available',
    model: 'none'
  };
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
    const requestData: BusinessIntelligenceRequest = await req.json();
    const { business_context, analysis_type, content_silos } = requestData;

    // Validate required fields
    if (!business_context?.name || !business_context?.industry || !business_context?.location) {
      throw new Error('Business name, industry, and location are required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !serviceKey) {
      throw new Error('Supabase configuration missing');
    }

    // Generate AI prompt for business intelligence
    const aiPrompt = generateBusinessIntelligencePrompt(requestData);
    
    // Use Perplexity for market analysis to get real-time data
    const usePerplexity = analysis_type === 'market_analysis' || analysis_type === 'competitor_insights';
    const aiResponse = await makeAIRequest(aiPrompt, usePerplexity);

    let analysis_results = {
      business_context,
      analysis_type,
      model_used: aiResponse.model,
      generated_at: new Date().toISOString(),
      success: aiResponse.success
    };

    if (aiResponse.success) {
      try {
        // Try to parse as JSON
        const parsedAnalysis = JSON.parse(aiResponse.content);
        analysis_results = {
          ...analysis_results,
          ...parsedAnalysis
        };
      } catch (parseError) {
        // If not JSON, store as text analysis
        analysis_results = {
          ...analysis_results,
          text_analysis: aiResponse.content
        };
      }

      // Add citations if from Perplexity
      if (aiResponse.citations) {
        analysis_results.citations = aiResponse.citations;
      }
    } else {
      // Fallback analysis based on business context
      analysis_results.fallback_analysis = {
        industry_insights: `${business_context.industry} businesses in ${business_context.location} typically focus on local customer acquisition and retention.`,
        local_opportunities: [
          `Optimize for "${business_context.industry} in ${business_context.location}" keywords`,
          'Build strong local partnerships and community presence',
          'Leverage customer testimonials and local reviews'
        ],
        digital_strategy: [
          'Establish strong Google My Business presence',
          'Create location-specific content and landing pages',
          'Engage with local community on social media'
        ],
        growth_recommendations: [
          'Focus on customer experience and referral programs',
          'Implement local SEO best practices',
          'Develop strategic partnerships with complementary businesses'
        ]
      };
    }

    // Store analysis results in database for future reference
    const analysisRecord = {
      business_name: business_context.name,
      business_industry: business_context.industry,
      business_location: business_context.location,
      analysis_type,
      analysis_results,
      created_at: new Date().toISOString()
    };

    try {
      await fetch(`${supabaseUrl}/rest/v1/business_intelligence`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${serviceKey}`,
          'apikey': serviceKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(analysisRecord)
      });
    } catch (dbError) {
      console.log('Failed to store analysis in database:', dbError.message);
      // Continue with response even if DB storage fails
    }

    // Generate actionable recommendations
    const actionable_recommendations = generateActionableRecommendations(analysis_results, business_context);

    return new Response(JSON.stringify({
      data: {
        message: `Business intelligence analysis completed using ${analysis_results.model_used}`,
        business_context,
        analysis_type,
        analysis_results,
        actionable_recommendations,
        metadata: {
          model_used: analysis_results.model_used,
          has_real_time_data: !!aiResponse.citations,
          analysis_completeness: aiResponse.success ? 'complete' : 'partial',
          generated_at: analysis_results.generated_at
        }
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Business intelligence error:', error);
    
    const errorResponse = {
      error: {
        code: 'BUSINESS_INTELLIGENCE_FAILED',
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

// Helper function to generate actionable recommendations
function generateActionableRecommendations(analysis: any, business_context: any) {
  const recommendations = [];

  // Content marketing recommendations
  recommendations.push({
    category: 'Content Marketing',
    priority: 'high',
    timeframe: '30 days',
    action: `Create location-specific content targeting "${business_context.industry} in ${business_context.location}"`,
    expected_impact: 'Improved local search visibility',
    resources_needed: ['Content writer', '2-3 hours per week']
  });

  // Local SEO recommendations
  recommendations.push({
    category: 'Local SEO',
    priority: 'high',
    timeframe: '14 days',
    action: 'Optimize Google My Business profile with complete information and regular posts',
    expected_impact: 'Higher local search rankings',
    resources_needed: ['30 minutes weekly for updates']
  });

  // Community engagement recommendations
  recommendations.push({
    category: 'Community Engagement',
    priority: 'medium',
    timeframe: '60 days',
    action: `Partner with complementary ${business_context.industry} businesses for cross-referrals`,
    expected_impact: 'Increased referral traffic and credibility',
    resources_needed: ['Networking time', 'Partnership agreements']
  });

  // Digital presence recommendations
  recommendations.push({
    category: 'Digital Presence',
    priority: 'medium',
    timeframe: '45 days',
    action: 'Implement customer review collection and management system',
    expected_impact: 'Improved online reputation and trust signals',
    resources_needed: ['Review management tool', 'Process documentation']
  });

  return recommendations;
}
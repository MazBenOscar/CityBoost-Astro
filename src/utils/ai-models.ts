// AI Model Configuration and Management
// Updated for Claude Sonnet 4 and improved capabilities

export const AI_MODELS = {
  // Claude Models (2025 API)
  claude: {
    opus4_latest: {
      id: 'claude-opus-4-1-20250805', // Latest Claude Opus 4.1
      name: 'Claude Opus 4.1',
      maxTokens: 8192,
      contextWindow: 200000,
      costPer1kTokens: 0.015, // Premium model
      capabilities: ['reasoning', 'code', 'analysis', 'creative', 'advanced-reasoning'],
      useFor: ['complex-analysis', 'business-intelligence', 'advanced-content']
    },
    opus4: {
      id: 'claude-opus-4-20250514', // Claude Opus 4
      name: 'Claude Opus 4',
      maxTokens: 8192,
      contextWindow: 200000,
      costPer1kTokens: 0.015,
      capabilities: ['reasoning', 'code', 'analysis', 'creative'],
      useFor: ['content-generation', 'optimization', 'analysis']
    },
    sonnet4: {
      id: 'claude-sonnet-4-20250514', // Claude Sonnet 4 (2025)
      name: 'Claude Sonnet 4',
      maxTokens: 8192,
      contextWindow: 200000,
      costPer1kTokens: 0.003, // $3 per 1M tokens
      capabilities: ['reasoning', 'code', 'analysis', 'creative'],
      useFor: ['content-generation', 'optimization', 'analysis']
    }
  },
  
  // Perplexity Models
  perplexity: {
    sonar: {
      id: 'sonar', // Simplified Perplexity model reference
      name: 'Perplexity Sonar',
      maxTokens: 4000,
      contextWindow: 127072,
      capabilities: ['web-search', 'citations', 'real-time'],
      useFor: ['research', 'fact-checking']
    }
  }
} as const;

export type AIModelId = keyof typeof AI_MODELS.claude | keyof typeof AI_MODELS.perplexity;

// Enhanced AI Request Configuration
export interface AIRequestConfig {
  model: string;
  maxTokens?: number;
  temperature?: number;
  topP?: number;
  stream?: boolean;
  retries?: number;
  timeout?: number;
}

// Content Generation Specific Models
export const CONTENT_MODELS = {
  drafting: AI_MODELS.claude.sonnet4,
  optimization: AI_MODELS.claude.sonnet4, // Claude Sonnet 4 for better quality
  research: AI_MODELS.perplexity.sonar,
  planning: AI_MODELS.claude.sonnet4,
  business_intelligence: AI_MODELS.claude.opus4_latest, // Opus 4.1 for advanced analysis
  advanced_analysis: AI_MODELS.claude.opus4
} as const;

// Model Selection Logic
export function selectOptimalModel(task: string, priority: 'speed' | 'quality' | 'cost' = 'quality') {
  const taskModelMap = {
    'content-generation': priority === 'cost' ? AI_MODELS.claude.sonnet4 : AI_MODELS.claude.opus4,
    'seo-optimization': priority === 'cost' ? AI_MODELS.claude.sonnet4 : AI_MODELS.claude.opus4,
    'research': AI_MODELS.perplexity.sonar,
    'planning': AI_MODELS.claude.sonnet4,
    'business-intelligence': AI_MODELS.claude.opus4_latest,
    'advanced-analysis': AI_MODELS.claude.opus4
  };

  return taskModelMap[task as keyof typeof taskModelMap] || AI_MODELS.claude.sonnet4;
}

// Enhanced Prompt Templates for Sonnet 4
export const ENHANCED_PROMPTS = {
  contentDrafting: (context: any) => `You are an expert content writer specializing in local SEO and business marketing. 

CONTEXT:
- Topic: "${context.topic}"
- Target Keywords: ${context.keywords?.join(', ') || 'Not specified'}
- Business Type: ${context.businessType || 'General'}
- Location: ${context.location || 'General'}
- Word Count Target: ${context.wordCount || '1500'} words
- Research Context: ${context.research || 'No specific research data'}

REQUIREMENTS:
1. Write a comprehensive, engaging article that provides genuine value
2. Include practical, actionable advice specific to the industry/location
3. Use proper heading structure (H1, H2, H3) for readability
4. Naturally incorporate target keywords without keyword stuffing
5. Include relevant statistics, examples, and case studies when possible
6. End with a compelling call-to-action
7. Write in a professional yet approachable tone
8. Ensure content is factually accurate and up-to-date

OUTPUT FORMAT:
Please provide the article in clean Markdown format with:
- Clear heading hierarchy
- Well-structured paragraphs (3-5 sentences each)
- Bullet points or numbered lists where appropriate
- Bold text for emphasis on key points
- No HTML tags, just pure Markdown

Write the complete article now:`,

  seoOptimization: (context: any) => `You are an SEO expert analyzing and optimizing blog content for maximum search visibility.

ARTICLE TO ANALYZE:
Title: "${context.title}"
Current Meta Description: ${context.metaDescription || 'None provided'}
Target Keyword: "${context.targetKeyword}"
Content Preview: ${context.content?.substring(0, 2000)}...

ANALYSIS TASKS:
1. Content Quality Assessment
2. Keyword Integration Analysis  
3. Meta Tags Optimization
4. Internal Linking Opportunities
5. Schema.org Markup Generation
6. Readability Improvements

PROVIDE JSON RESPONSE:
{
  "seo_score": <number 0-100>,
  "optimized_title": "<improved title>",
  "optimized_meta_description": "<150-160 chars>",
  "content_improvements": ["<specific suggestion>", ...],
  "internal_linking_opportunities": ["<link suggestion>", ...],
  "schema_markup": {<JSON-LD Article schema>},
  "keyword_recommendations": ["<additional keywords>", ...],
  "readability_score": <number 0-100>,
  "technical_seo_issues": ["<issue>", ...]
}

Analyze and optimize now:`,

  businessCustomization: (context: any) => `You are a local business marketing expert. Customize the following content for the specific business context.

BUSINESS CONTEXT:
- Industry: ${context.industry || 'General'}
- Location: ${context.location || 'General'}
- Target Audience: ${context.audience || 'General consumers'}
- Business Size: ${context.businessSize || 'Small-Medium'}
- Unique Value Proposition: ${context.uvp || 'Not specified'}

CONTENT TO CUSTOMIZE:
${context.content}

CUSTOMIZATION REQUIREMENTS:
1. Adapt language and examples for the specific industry
2. Include location-specific references and considerations
3. Address pain points specific to this business type
4. Incorporate industry-specific terminology naturally
5. Suggest local partnership or networking opportunities
6. Include relevant local regulations or considerations
7. Provide industry-specific success metrics

Return the customized content in the same format as provided.`
};

// Streaming Response Handler
export class AIStreamHandler {
  private decoder = new TextDecoder();
  
  async *processStream(response: Response): AsyncGenerator<string, void, unknown> {
    if (!response.body) {
      throw new Error('No response body for streaming');
    }

    const reader = response.body.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = this.decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') return;
            
            try {
              const parsed = JSON.parse(data);
              if (parsed.delta?.text) {
                yield parsed.delta.text;
              }
            } catch (e) {
              // Skip invalid JSON
              continue;
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  }
}

// Error Handling and Retry Logic
export class AIRequestManager {
  private retryCount = 0;
  private maxRetries = 3;
  private baseDelay = 1000; // 1 second

  async makeRequest(config: AIRequestConfig & { url: string; headers: Record<string, string>; body: any }) {
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        const response = await fetch(config.url, {
          method: 'POST',
          headers: config.headers,
          body: JSON.stringify(config.body)
        });

        if (!response.ok) {
          if (attempt === this.maxRetries) {
            throw new Error(`AI API request failed after ${this.maxRetries} attempts: ${response.statusText}`);
          }
          
          // Exponential backoff
          await this.delay(this.baseDelay * Math.pow(2, attempt - 1));
          continue;
        }

        return response;
      } catch (error) {
        if (attempt === this.maxRetries) {
          throw error;
        }
        await this.delay(this.baseDelay * Math.pow(2, attempt - 1));
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Usage tracking for cost management
export class AIUsageTracker {
  private static usage: Record<string, { requests: number; tokens: number; cost: number }> = {};

  static trackUsage(modelId: string, tokensUsed: number) {
    if (!this.usage[modelId]) {
      this.usage[modelId] = { requests: 0, tokens: 0, cost: 0 };
    }
    
    this.usage[modelId].requests++;
    this.usage[modelId].tokens += tokensUsed;
    
    // Calculate cost based on model
    const model = Object.values(AI_MODELS.claude).find(m => m.id === modelId);
    if (model) {
      this.usage[modelId].cost += (tokensUsed / 1000) * model.costPer1kTokens;
    }
  }

  static getUsageReport() {
    return { ...this.usage };
  }

  static resetUsage() {
    this.usage = {};
  }
}
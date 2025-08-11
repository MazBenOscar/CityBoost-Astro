import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Content Silos Functions
export async function getContentSilos(parentId?: string) {
  let query = supabase
    .from('content_silos')
    .select('*')
    .order('created_at', { ascending: true });
  
  if (parentId !== undefined) {
    if (parentId === null) {
      query = query.is('parent_silo_id', null);
    } else {
      query = query.eq('parent_silo_id', parentId);
    }
  }
  
  const { data, error } = await query;
  
  if (error) {
    console.error('Error fetching content silos:', error);
    return [];
  }
  
  return data || [];
}

export async function getContentSiloBySlug(slug: string) {
  const { data, error } = await supabase
    .from('content_silos')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching content silo:', error);
    return null;
  }
  
  return data;
}

// Blog Topics Functions
export async function getBlogTopics(siloId?: string, status?: string) {
  let query = supabase
    .from('blog_topics')
    .select('*, content_silos!inner(name, slug)')
    .order('created_at', { ascending: false });
  
  if (siloId) {
    query = query.eq('silo_id', siloId);
  }
  
  if (status) {
    query = query.eq('status', status);
  }
  
  const { data, error } = await query;
  
  if (error) {
    console.error('Error fetching blog topics:', error);
    return [];
  }
  
  return data || [];
}

export async function getBlogTopicById(id: string) {
  const { data, error } = await supabase
    .from('blog_topics')
    .select('*, content_silos!inner(name, slug)')
    .eq('id', id)
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching blog topic:', error);
    return null;
  }
  
  return data;
}

// Blog Articles Functions
export async function getBlogArticles(status: string = 'published', limit: number = 10) {
  const { data, error } = await supabase
    .from('blog_articles')
    .select('*, content_silos!inner(name, slug), blog_topics!inner(title)')
    .eq('status', status)
    .order('publish_date', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('Error fetching blog articles:', error);
    return [];
  }
  
  return data || [];
}

export async function getBlogArticleBySlug(slug: string) {
  const { data, error } = await supabase
    .from('blog_articles')
    .select('*, content_silos!inner(name, slug), blog_topics!inner(title)')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching blog article:', error);
    return null;
  }
  
  return data;
}

export async function getBlogArticlesBySilo(siloSlug: string, status: string = 'published', limit: number = 10) {
  const { data, error } = await supabase
    .from('blog_articles')
    .select('*, content_silos!inner(name, slug), blog_topics!inner(title)')
    .eq('content_silos.slug', siloSlug)
    .eq('status', status)
    .order('publish_date', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('Error fetching blog articles by silo:', error);
    return [];
  }
  
  return data || [];
}

// Content Generation Helper Functions
export async function updateTopicStatus(topicId: string, status: string, researchData?: any) {
  const updateData: any = { status, updated_at: new Date().toISOString() };
  
  if (researchData) {
    updateData.research_data = researchData;
  }
  
  const { data, error } = await supabase
    .from('blog_topics')
    .update(updateData)
    .eq('id', topicId)
    .select()
    .maybeSingle();
  
  if (error) {
    console.error('Error updating topic status:', error);
    return null;
  }
  
  return data;
}

export async function createBlogArticle(article: {
  title: string;
  slug: string;
  topic_id: string;
  silo_id: string;
  content?: string;
  meta_description?: string;
  status?: string;
}) {
  const { data, error } = await supabase
    .from('blog_articles')
    .insert({
      ...article,
      status: article.status || 'draft',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })
    .select()
    .maybeSingle();
  
  if (error) {
    console.error('Error creating blog article:', error);
    return null;
  }
  
  return data;
}
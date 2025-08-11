import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://yankeiuuuptsabjvxvmo.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhbmtlaXV1dXB0c2FianZ4dm1vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MjcyNDUsImV4cCI6MjA3MDUwMzI0NX0.x-YW8xrXYuBs7-YRImIzayGDZTTDZUNOPqJDk-AZCOI";
const supabase = createClient(supabaseUrl, supabaseAnonKey);
async function getContentSilos(parentId) {
  let query = supabase.from("content_silos").select("*").order("created_at", { ascending: true });
  const { data, error } = await query;
  if (error) {
    console.error("Error fetching content silos:", error);
    return [];
  }
  return data || [];
}
async function getBlogArticles(status = "published", limit = 10) {
  const { data, error } = await supabase.from("blog_articles").select("*, content_silos!inner(name, slug), blog_topics!inner(title)").eq("status", status).order("publish_date", { ascending: false }).limit(limit);
  if (error) {
    console.error("Error fetching blog articles:", error);
    return [];
  }
  return data || [];
}

export { getBlogArticles, getContentSilos };

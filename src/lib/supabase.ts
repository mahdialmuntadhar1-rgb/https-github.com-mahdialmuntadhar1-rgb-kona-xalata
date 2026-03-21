import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export const getSupabase = () => {
  if (!supabaseInstance) {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
    
    if (!url || !key) {
      // Return a dummy client or throw a more descriptive error only when accessed
      console.warn('Supabase credentials missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return null as unknown as SupabaseClient;
    }
    
    supabaseInstance = createClient(url, key);
  }
  return supabaseInstance;
};

// Export a proxy that initializes on first access
export const supabase = new Proxy({} as SupabaseClient, {
  get: (_target, prop) => {
    const client = getSupabase();
    if (!client) {
      throw new Error('Supabase client not initialized. Check your environment variables.');
    }
    const value = Reflect.get(client, prop);
    return typeof value === 'function' ? value.bind(client) : value;
  }
});

export type Business = {
  id: string;
  name_en: string;
  name_ar: string | null;
  name_ku: string | null;
  category: string;
  governorate: string;
  city: string;
  address_en: string | null;
  address_ar: string | null;
  phone: string | null;
  website: string | null;
  rating: number;
  review_count: number;
  is_verified: boolean;
  is_featured: boolean;
  description_en: string | null;
  description_ar: string | null;
  description_ku: string | null;
  tags: string[] | null;
  image_url: string | null;
  source: string | null;
  source_verified: boolean;
  created_at: string;
  updated_at: string;
};

export type Review = {
  id: string;
  business_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type AgentLog = {
  id: string;
  agent_name: string;
  status: 'running' | 'completed' | 'failed';
  records_inserted: number;
  records_skipped: number;
  errors: number;
  source: string;
  started_at: string;
  completed_at: string | null;
  notes: string | null;
};

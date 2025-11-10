import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xrobjmxnjwdtkxqcglvr.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'process.env.SUPABASE_KEY'
);
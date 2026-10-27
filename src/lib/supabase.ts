import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 
  process.env.NEXT_PUBLIC_SUPABASE_URL || 
  process.env.SUPABASE_URL || 
  'https://aobqxnqiyosbqnbojqkv.supabase.co';

const supabaseAnonKey = 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
  process.env.SUPABASE_ANON_KEY || 
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFvYnF4bnFpeW9zYnFuYm9qcWt2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyMzA3MjcsImV4cCI6MjA5NjgwNjcyN30.2joaciDXha-j5O1hnnBKuCSCSicSdegLiCfEPrw4NII';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

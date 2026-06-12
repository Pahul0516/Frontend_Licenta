import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://dqxlpviizbfilkinbsda.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_v1aoUVppIdgH0wLKT4JEsQ_Y054oaL6';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

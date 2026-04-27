const { createClient } = require('@supabase/supabase-js');
const env = require('./env');

const supabaseUrl = env.supabase.url;
// Use service role key to bypass RLS for backend operations
const supabaseKey = env.supabase.serviceRoleKey || env.supabase.anonKey;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials missing. Supabase integration will be disabled.');
}

const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

module.exports = supabase;

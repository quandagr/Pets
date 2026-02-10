import { createClient } from '@supabase/supabase-js'
const baseUrl = import.meta.env.VITE_BASE_URL;
const token = import.meta.env.VITE_TOKEN;
const supabase= createClient(baseUrl, token);
export default supabase;
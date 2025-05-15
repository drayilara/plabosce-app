import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    // Supabase client handles these by default:
    autoRefreshToken: true, // Automatically refresh the token when it expires
    persistSession: true,   // Persist session in localStorage
    detectSessionInUrl: true // Detect session from URL (e.g., after OAuth redirect)
  }
});


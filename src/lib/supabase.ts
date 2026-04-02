import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/**
 * PuttForGood Supabase Client
 * Used for Client-Side Auth and Data Fetching, syncing with SSR cookies
 */
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

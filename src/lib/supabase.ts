import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anon) {
  console.error("Missing Supabase env vars. Check .env and Vercel project settings.");
}

export const supabase = createClient(url || "", anon || "");

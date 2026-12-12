import { createClient } from "@supabase/supabase-js";

// Henter miljøvariabler fra .env
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseKey = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Opretter forbindelse til Supabase
export const supabase = createClient(supabaseUrl, supabaseKey);

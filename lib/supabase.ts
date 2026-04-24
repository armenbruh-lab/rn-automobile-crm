import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://eciaqftxutkxfudobdda.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVjaWFxZnR4dXRreGZ1ZG9iZGRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5ODM2NjEsImV4cCI6MjA5MjU1OTY2MX0.OLMUhToZudaFeCoGeXGrdRxRSLWMpOm_otgLW85s0aU"

export const supabase = createClient(supabaseUrl, supabaseKey)
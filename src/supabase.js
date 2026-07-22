import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://ncnzmgaijvilbcgvxnyx.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jbnptZ2FpanZpbGJjZ3Z4bnl4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NjUwMzIsImV4cCI6MjA5NDQ0MTAzMn0.-4kmJwkGI5PHAGSgy4WSDCL1SgtaZgIDXMsWbQEC-fw'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
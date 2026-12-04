import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL= "https://telbzdejttawqynwqufg.supabase.co"
const SUPABASE_PUBLIC_KEY="sb_publishable__7OyxofhF-3cbFge9H3V8w_Fnb6CK31"

const supabase= createClient(SUPABASE_URL,SUPABASE_PUBLIC_KEY)

export default supabase
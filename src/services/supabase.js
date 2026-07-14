import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://xxtljjpdyxikiwyddikw.supabase.co";
const supabaseKey = "sb_publishable_N6u52lAqMIAaAfSMVAbvNw_xFKERQ3l";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

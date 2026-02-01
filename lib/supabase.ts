
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://fagzjjzanxnnwwplozfg.supabase.co';
const supabaseKey = 'sb_publishable_diVWSdkpHj4c7HuvSwmQOg_bHrAf1HH';

export const supabase = createClient(supabaseUrl, supabaseKey);

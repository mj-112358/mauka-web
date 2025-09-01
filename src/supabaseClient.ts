import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://db.blzgiugddzjxwzowdspu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsemdpdWdkZHpqeHd6b3dkc3B1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3Mjg2OTYsImV4cCI6MjA3MjMwNDY5Nn0.tg69bMskdqxKvTknpsFxs_mF0-JnLDDtTiB4XSMohaY';

export const supabase = createClient(supabaseUrl, supabaseKey);

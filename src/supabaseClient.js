import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ibyyswtvfgadsxzsgmwq.supabase.co'; // Substitua pela sua URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlieXlzd3R2ZmdhZHN4enNnbXdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NTYxMjgsImV4cCI6MjA3MDUzMjEyOH0.lxdM5cW1CfnbMbCkAxM1bLstcSxod7md46dyA5WPTl8'; // Substitua pela sua chave

export const supabase = createClient(supabaseUrl, supabaseKey);
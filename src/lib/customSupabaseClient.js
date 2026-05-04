import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bejxmmgqdqgzqcywmjsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJlanhtbWdxZHFnenFjeXdtanNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NzI0NDUsImV4cCI6MjA4NzU0ODQ0NX0.5PkMQuaFh3bu8o5qMxfMTuoVeFHbp2NQjgSOXKxU8sI';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};

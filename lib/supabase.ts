import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ywyatnvjrsczpkqahkea.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3eWF0bnZqcnNjenBrcWFoa2VhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1NjkwOTcsImV4cCI6MjA5NjE0NTA5N30.MpKQZ9TbT09GvJ8s-xIKR9cnMiz4l9lXqp3i8TqWTn0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
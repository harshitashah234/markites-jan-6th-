// Supabase Configuration
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'https://jtcqumcnrkiitsabykxi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0Y3F1bWNucmtpaXRzYWJ5a3hpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA0NjI3MTIsImV4cCI6MjA2NjAzODcxMn0.rNeN-azVJFszfKnZlqXjlfZsmN7yrx5jeP2AE64Qic4';

// Initialize Supabase client
const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export for use in other scripts
window.supabaseClient = supabaseClient;

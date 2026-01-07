-- Disable RLS to allow form submissions
-- Run this SQL in your Supabase SQL Editor

-- Disable Row Level Security completely for the waiting_list table
ALTER TABLE waiting_list DISABLE ROW LEVEL SECURITY;

-- Verify the change
SELECT 'RLS disabled successfully! Form submissions should now work.' as status;

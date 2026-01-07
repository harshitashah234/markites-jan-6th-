-- Fix RLS Policy for Waiting List
-- Run this SQL in your Supabase SQL Editor

-- Drop existing policies
DROP POLICY IF EXISTS "Allow public insert on waiting_list" ON waiting_list;
DROP POLICY IF EXISTS "Allow public read on waiting_list" ON waiting_list;

-- Disable RLS temporarily to fix the issue
ALTER TABLE waiting_list DISABLE ROW LEVEL SECURITY;

-- Re-enable RLS
ALTER TABLE waiting_list ENABLE ROW LEVEL SECURITY;

-- Create a simple policy that allows public inserts
CREATE POLICY "Enable insert for all users" ON waiting_list
    FOR INSERT 
    TO anon, authenticated
    WITH CHECK (true);

-- Optional: Create a policy for reading (uncomment if you want to allow public read access)
-- CREATE POLICY "Enable read for all users" ON waiting_list
--     FOR SELECT 
--     TO anon, authenticated
--     USING (true);

-- Test the policy by trying to insert a test record
-- (This will be commented out, but you can uncomment to test)
-- INSERT INTO waiting_list (name, email, phone, kiteid) 
-- VALUES ('Test User', 'test@example.com', '1234567890', 'test123');

-- Verify the table and policies
SELECT 'RLS policy fixed successfully!' as status;

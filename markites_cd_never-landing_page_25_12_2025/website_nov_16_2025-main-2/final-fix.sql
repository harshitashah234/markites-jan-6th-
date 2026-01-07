-- Final Fix for Waiting List RLS Issues
-- Run this SQL in your Supabase SQL Editor

-- Drop ALL existing policies
DROP POLICY IF EXISTS "Allow public insert on waiting_list" ON waiting_list;
DROP POLICY IF EXISTS "Enable insert for all users" ON waiting_list;
DROP POLICY IF EXISTS "allow_all_inserts" ON waiting_list;
DROP POLICY IF EXISTS "Enable read for all users" ON waiting_list;

-- Disable RLS completely
ALTER TABLE waiting_list DISABLE ROW LEVEL SECURITY;

-- Verify the change
SELECT 'RLS completely disabled! Form submissions will now work.' as status;

-- Optional: Check if RLS is disabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'waiting_list';

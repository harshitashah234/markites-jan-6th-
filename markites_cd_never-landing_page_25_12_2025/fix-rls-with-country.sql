-- Fix RLS Policy for Waiting List with Country Column
-- Run this SQL in your Supabase SQL Editor
-- This will allow public inserts while keeping RLS enabled for security

-- Step 1: Drop any existing policies that might conflict
DROP POLICY IF EXISTS "Allow public insert on waiting_list" ON waiting_list;
DROP POLICY IF EXISTS "Enable insert for all users" ON waiting_list;
DROP POLICY IF EXISTS "allow_all_inserts" ON waiting_list;
DROP POLICY IF EXISTS "Allow public read on waiting_list" ON waiting_list;
DROP POLICY IF EXISTS "Enable read for all users" ON waiting_list;
DROP POLICY IF EXISTS "Allow public count on waiting_list" ON waiting_list;

-- Step 2: Ensure RLS is enabled
ALTER TABLE waiting_list ENABLE ROW LEVEL SECURITY;

-- Step 3: Create a policy that allows public inserts (for anonymous users)
-- This allows anyone to insert into the waiting list
CREATE POLICY "Allow public insert on waiting_list" ON waiting_list
    FOR INSERT 
    TO anon, authenticated
    WITH CHECK (true);

-- Step 4: Optional - Create a policy for reading (if you need to display the list)
-- Uncomment the lines below if you want to allow public read access
-- CREATE POLICY "Allow public read on waiting_list" ON waiting_list
--     FOR SELECT 
--     TO anon, authenticated
--     USING (true);

-- Step 5: Optional - Create a policy for counting (useful for showing waitlist count)
CREATE POLICY "Allow public count on waiting_list" ON waiting_list
    FOR SELECT 
    TO anon, authenticated
    USING (true);

-- Verify the policies
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'waiting_list';

SELECT 'RLS policies updated successfully! Public inserts are now allowed.' as status;


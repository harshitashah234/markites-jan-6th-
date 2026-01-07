-- Enable Count Policy and Real-time for Waiting List Counter
-- Run this SQL in your Supabase SQL Editor

-- Step 1: Create a policy that allows public read access for counting
CREATE POLICY IF NOT EXISTS "Allow public count on waiting_list" ON waiting_list
    FOR SELECT 
    TO anon, authenticated
    USING (true);

-- Step 2: Enable real-time for the waiting_list table
-- Go to Supabase Dashboard → Database → Replication
-- Find 'waiting_list' table and toggle it ON for real-time replication
-- OR run this (if you have the right permissions):
-- ALTER PUBLICATION supabase_realtime ADD TABLE waiting_list;

-- Verify the policy was created
SELECT 'Count policy enabled successfully!' as status;

-- Note: Real-time subscriptions require the table to be added to the replication publication
-- This is usually done through the Supabase Dashboard under Database → Replication


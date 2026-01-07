-- Verify KiteID Unique Constraint
-- Run this SQL in your Supabase SQL Editor to verify the KiteID unique constraint is set up correctly

-- Check if the unique constraint exists on kiteid
SELECT 
    conname AS constraint_name,
    contype AS constraint_type,
    a.attname AS column_name
FROM pg_constraint c
JOIN pg_class t ON c.conrelid = t.oid
JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = ANY(c.conkey)
WHERE t.relname = 'waiting_list' 
  AND a.attname = 'kiteid'
  AND contype = 'u';

-- Expected result: Should show a unique constraint on the kiteid column

-- Test: Try to insert duplicate KiteID (this should fail)
-- Uncomment the lines below to test:
-- INSERT INTO waiting_list (name, email, phone, kiteid) 
-- VALUES ('Test User 1', 'test1@example.com', '1234567890', 'testkiteid');
-- 
-- INSERT INTO waiting_list (name, email, phone, kiteid) 
-- VALUES ('Test User 2', 'test2@example.com', '0987654321', 'testkiteid');
-- -- This second insert should fail with a unique constraint violation

-- Verify the constraint is working
SELECT 'KiteID unique constraint verification complete!' as status;




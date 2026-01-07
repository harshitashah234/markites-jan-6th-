-- Complete Migration: Phone to Country + RLS Fix
-- Run this SQL in your Supabase SQL Editor
-- This will update your database schema and fix RLS policies in one go

-- ============================================
-- PART 1: Update Database Schema
-- ============================================

-- Step 1: Add the country column
ALTER TABLE waiting_list 
ADD COLUMN IF NOT EXISTS country VARCHAR(100);

-- Step 2: Set a default country for any existing records (if table has data)
UPDATE waiting_list 
SET country = 'Unknown' 
WHERE country IS NULL;

-- Step 3: Make phone column nullable (so we can drop it)
DO $$ 
BEGIN
    -- Check if phone column exists and is NOT NULL, then make it nullable
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'waiting_list' 
        AND column_name = 'phone' 
        AND is_nullable = 'NO'
    ) THEN
        ALTER TABLE waiting_list ALTER COLUMN phone DROP NOT NULL;
    END IF;
END $$;

-- Step 4: Remove the phone column
ALTER TABLE waiting_list 
DROP COLUMN IF EXISTS phone;

-- Step 5: Make country required for new entries
ALTER TABLE waiting_list 
ALTER COLUMN country SET NOT NULL;

-- ============================================
-- PART 2: Fix RLS Policies
-- ============================================

-- Step 6: Drop any existing policies that might conflict
DROP POLICY IF EXISTS "Allow public insert on waiting_list" ON waiting_list;
DROP POLICY IF EXISTS "Enable insert for all users" ON waiting_list;
DROP POLICY IF EXISTS "allow_all_inserts" ON waiting_list;
DROP POLICY IF EXISTS "Allow public read on waiting_list" ON waiting_list;
DROP POLICY IF EXISTS "Enable read for all users" ON waiting_list;
DROP POLICY IF EXISTS "Allow public count on waiting_list" ON waiting_list;

-- Step 7: Ensure RLS is enabled
ALTER TABLE waiting_list ENABLE ROW LEVEL SECURITY;

-- Step 8: Create a policy that allows public inserts (for anonymous users)
CREATE POLICY "Allow public insert on waiting_list" ON waiting_list
    FOR INSERT 
    TO anon, authenticated
    WITH CHECK (true);

-- Step 9: Create a policy for counting (useful for showing waitlist count)
CREATE POLICY "Allow public count on waiting_list" ON waiting_list
    FOR SELECT 
    TO anon, authenticated
    USING (true);

-- ============================================
-- Verification
-- ============================================

-- Verify the table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable
FROM information_schema.columns 
WHERE table_name = 'waiting_list'
ORDER BY ordinal_position;

-- Verify the policies
SELECT 
    policyname,
    cmd,
    roles
FROM pg_policies 
WHERE tablename = 'waiting_list';

SELECT '✅ Migration complete! Schema updated and RLS policies fixed.' as status;


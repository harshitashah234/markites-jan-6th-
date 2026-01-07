-- Migration: Replace phone column with country column
-- Run this SQL in your Supabase SQL Editor
-- This will update your existing database to match the new form structure

-- Step 1: Add the country column
ALTER TABLE waiting_list 
ADD COLUMN IF NOT EXISTS country VARCHAR(100);

-- Step 2: Set a default country for any existing records (if table has data)
-- This ensures all rows have a country value before we make it NOT NULL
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

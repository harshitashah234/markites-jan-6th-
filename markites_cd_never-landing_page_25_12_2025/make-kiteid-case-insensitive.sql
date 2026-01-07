-- Make KiteID Case-Insensitive
-- Run this SQL in your Supabase SQL Editor to enforce case-insensitive KiteID uniqueness

-- Step 1: Drop the existing unique constraint on kiteid (if it exists)
ALTER TABLE waiting_list DROP CONSTRAINT IF EXISTS waiting_list_kiteid_key;

-- Step 2: Create a case-insensitive unique index on kiteid
-- This ensures that "yASH", "YASH", "yash" are all treated as the same
CREATE UNIQUE INDEX IF NOT EXISTS idx_waiting_list_kiteid_lower 
ON waiting_list (LOWER(kiteid));

-- Step 3: Update existing records to lowercase (if any exist)
UPDATE waiting_list 
SET kiteid = LOWER(kiteid)
WHERE kiteid != LOWER(kiteid);

-- Step 4: Create a trigger to automatically convert KiteID to lowercase on insert/update
CREATE OR REPLACE FUNCTION lowercase_kiteid()
RETURNS TRIGGER AS $$
BEGIN
    NEW.kiteid = LOWER(NEW.kiteid);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if it exists
DROP TRIGGER IF EXISTS trigger_lowercase_kiteid ON waiting_list;

-- Create the trigger
CREATE TRIGGER trigger_lowercase_kiteid
    BEFORE INSERT OR UPDATE ON waiting_list
    FOR EACH ROW
    EXECUTE FUNCTION lowercase_kiteid();

-- Verify the setup
SELECT 'KiteID case-insensitive constraint created successfully!' as status;

-- Test: Try to insert duplicate KiteIDs with different cases (should fail)
-- Uncomment to test:
-- INSERT INTO waiting_list (name, email, phone, kiteid) 
-- VALUES ('Test User 1', 'test1@example.com', '1234567890', 'TestKiteID');
-- 
-- INSERT INTO waiting_list (name, email, phone, kiteid) 
-- VALUES ('Test User 2', 'test2@example.com', '0987654321', 'testkiteid');
-- -- This second insert should fail because it's the same KiteID (case-insensitive)




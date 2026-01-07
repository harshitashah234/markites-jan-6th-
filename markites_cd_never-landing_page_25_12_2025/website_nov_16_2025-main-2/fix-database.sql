-- Fix Database Schema for Markites Waiting List
-- Run this SQL in your Supabase SQL Editor

-- Drop existing objects safely
DROP TABLE IF EXISTS waiting_list CASCADE;
DROP INDEX IF EXISTS idx_waiting_list_email;
DROP INDEX IF EXISTS idx_waiting_list_kiteid;
DROP INDEX IF EXISTS idx_waiting_list_status;
DROP INDEX IF EXISTS idx_waiting_list_created_at;

-- Create the waiting_list table with all required columns
CREATE TABLE waiting_list (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50) NOT NULL,
    kiteid VARCHAR(100) NOT NULL UNIQUE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance (using IF NOT EXISTS)
CREATE INDEX IF NOT EXISTS idx_waiting_list_email ON waiting_list(email);
CREATE INDEX IF NOT EXISTS idx_waiting_list_kiteid ON waiting_list(kiteid);
CREATE INDEX IF NOT EXISTS idx_waiting_list_status ON waiting_list(status);
CREATE INDEX IF NOT EXISTS idx_waiting_list_created_at ON waiting_list(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE waiting_list ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Allow public insert on waiting_list" ON waiting_list;

-- Create a policy that allows anyone to insert into the waiting list
CREATE POLICY "Allow public insert on waiting_list" ON waiting_list
    FOR INSERT WITH CHECK (true);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update the updated_at column
CREATE TRIGGER update_waiting_list_updated_at 
    BEFORE UPDATE ON waiting_list 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Verify the table was created correctly
SELECT 'Table created successfully!' as status;

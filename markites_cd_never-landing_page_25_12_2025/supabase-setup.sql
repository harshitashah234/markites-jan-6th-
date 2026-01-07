-- Supabase Database Setup for Markites Waiting List
-- Run this SQL in your Supabase SQL Editor

-- Create the waiting_list table
CREATE TABLE IF NOT EXISTS waiting_list (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    country VARCHAR(100) NOT NULL,
    kiteid VARCHAR(100) NOT NULL UNIQUE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_waiting_list_email ON waiting_list(email);
CREATE INDEX IF NOT EXISTS idx_waiting_list_kiteid ON waiting_list(kiteid);
CREATE INDEX IF NOT EXISTS idx_waiting_list_status ON waiting_list(status);
CREATE INDEX IF NOT EXISTS idx_waiting_list_created_at ON waiting_list(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE waiting_list ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert into the waiting list
-- but only authenticated users to read (you can modify this based on your needs)
CREATE POLICY "Allow public insert on waiting_list" ON waiting_list
    FOR INSERT WITH CHECK (true);

-- Optional: Create a policy for reading (uncomment if you want to allow public read access)
-- CREATE POLICY "Allow public read on waiting_list" ON waiting_list
--     FOR SELECT USING (true);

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

-- Optional: Create a view for analytics (uncomment if needed)
-- CREATE VIEW waiting_list_analytics AS
-- SELECT 
--     DATE(created_at) as signup_date,
--     COUNT(*) as signups_count,
--     status,
--     COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
--     COUNT(*) FILTER (WHERE status = 'approved') as approved_count
-- FROM waiting_list 
-- GROUP BY DATE(created_at), status
-- ORDER BY signup_date DESC;

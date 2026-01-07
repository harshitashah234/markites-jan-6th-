# 🚀 Quick Supabase Setup - 3 Steps

Your waitlist form is already connected to Supabase! Just follow these 3 steps:

## Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization and region
4. Enter project name: `markites-waiting-list`
5. Create a strong database password
6. Click "Create new project"

## Step 2: Set Up Database
1. In your Supabase dashboard, go to **SQL Editor**
2. Copy and paste this SQL code:

```sql
-- Create the waiting_list table
CREATE TABLE IF NOT EXISTS waiting_list (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50) NOT NULL,
    kiteid VARCHAR(100) NOT NULL UNIQUE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_waiting_list_email ON waiting_list(email);
CREATE INDEX IF NOT EXISTS idx_waiting_list_kiteid ON waiting_list(kiteid);
CREATE INDEX IF NOT EXISTS idx_waiting_list_status ON waiting_list(status);

-- Enable Row Level Security
ALTER TABLE waiting_list ENABLE ROW LEVEL SECURITY;

-- Allow public insert
CREATE POLICY "Allow public insert on waiting_list" ON waiting_list
    FOR INSERT WITH CHECK (true);
```

3. Click **Run** to execute

## Step 3: Add Your Credentials
1. In Supabase dashboard, go to **Settings** → **API**
2. Copy your **Project URL** and **anon public** key
3. Open `supabase-config.js` in your project
4. Replace the placeholder values:

```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co'; // Your Project URL
const SUPABASE_ANON_KEY = 'eyJ...'; // Your anon key
```

## ✅ Test It!
1. Open `waitinglist.html` in your browser
2. Fill out the form with test data
3. Submit the form
4. Check your Supabase dashboard → **Table Editor** → **waiting_list** to see the data

## 🎉 You're Done!
Your waitlist form is now fully connected to Supabase and will save all submissions to your database!

# Supabase Setup Guide for Markites Waiting List

This guide will help you set up Supabase integration for the Markites waiting list form.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com))
2. A new Supabase project

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `markites-waiting-list`
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
5. Click "Create new project"
6. Wait for the project to be set up (this may take a few minutes)

## Step 2: Set Up the Database

1. In your Supabase dashboard, go to the **SQL Editor**
2. Copy the contents of `supabase-setup.sql` and paste it into the SQL Editor
3. Click **Run** to execute the SQL script
4. This will create the `waiting_list` table with proper indexes and security policies

## Step 3: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## Step 4: Configure Your Website

1. Open `supabase-config.js` in your project
2. Replace the placeholder values:
   ```javascript
   const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // Replace with your Project URL
   const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your anon key
   ```

## Step 5: Test the Integration

1. Open `waitinglist.html` in your browser
2. Fill out the form with test data
3. Submit the form
4. Check your Supabase dashboard → **Table Editor** → **waiting_list** to see if the data was saved

## Database Schema

The `waiting_list` table has the following structure:

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `name` | VARCHAR(255) | User's full name |
| `email` | VARCHAR(255) | User's email (unique) |
| `phone` | VARCHAR(50) | User's phone number |
| `kiteid` | VARCHAR(100) | User's chosen KiteID (unique) |
| `status` | VARCHAR(20) | Status: 'pending', 'approved', or 'rejected' |
| `created_at` | TIMESTAMP | When the record was created |
| `updated_at` | TIMESTAMP | When the record was last updated |

## Security Features

- **Row Level Security (RLS)** is enabled
- Public users can only insert new records
- Email and KiteID are unique to prevent duplicates
- All data is validated before insertion

## Monitoring and Analytics

You can monitor your waiting list in the Supabase dashboard:

1. **Table Editor**: View all waiting list entries
2. **SQL Editor**: Run custom queries for analytics
3. **Logs**: Monitor form submissions and errors

## Troubleshooting

### Common Issues:

1. **"Database connection not available"**
   - Check that your Supabase URL and key are correct
   - Ensure your Supabase project is active

2. **"This email or KiteID is already registered"**
   - This is expected behavior - the system prevents duplicate entries
   - Users need to use different email or KiteID

3. **Form not submitting**
   - Check browser console for JavaScript errors
   - Ensure all required fields are filled
   - Verify internet connection

### Getting Help:

- Check the browser console for error messages
- Verify your Supabase credentials in `supabase-config.js`
- Test the database connection in Supabase dashboard

## Next Steps

Once everything is working:

1. **Customize the success message** in `script.js`
2. **Add email notifications** using Supabase Edge Functions
3. **Set up analytics** to track signup trends
4. **Implement admin dashboard** to manage the waiting list

## Security Notes

- The anon key is safe to use in client-side code
- Row Level Security prevents unauthorized access
- All form data is validated before database insertion
- Consider implementing rate limiting for production use

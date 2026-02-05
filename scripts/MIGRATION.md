# Data Migration Guide

This guide explains how to migrate dermatologist data from JSON files to Supabase.

## Prerequisites

1. **Supabase Project**: You need an active Supabase project
2. **Environment Variables**: Set up your `.env.local` file with:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## Step 1: Create Database Schema

1. Log in to your Supabase dashboard
2. Go to the SQL Editor
3. Copy and paste the contents of `scripts/schema.sql`
4. Run the SQL script to create the `doctors` and `reviews` tables

## Step 2: Install Dependencies

```bash
npm install
```

This will install `tsx` which is needed to run the TypeScript migration script.

## Step 3: Run the Migration

```bash
npm run migrate
```

This script will:
- Read all JSON files from the `data/` folder
- Transform the data to match the database schema
- Generate unique slugs for each doctor
- Insert the data into Supabase in batches of 100

## What Gets Migrated

The migration script transforms Google Places data to the following structure:

| JSON Field | Database Field | Notes |
|------------|---------------|-------|
| title | name | Cleaned up (removes "Best Dermatologist" etc.) |
| - | slug | Auto-generated from name |
| phoneUnformatted | phone | Falls back to phone if unformatted not available |
| address | address | Complete address |
| neighborhood | locality | Falls back to city if neighborhood not available |
| location.lat | lat | Latitude |
| location.lng | lng | Longitude |
| website | website | Website URL |
| postalCode | postal_code | Postal code |
| city | city | City name |
| state | state | State name |
| categories | tags | Array of categories |

## Default Values

Some fields are set with default values since they're not in the Google Places data:
- `rating`: 0 (to be updated with actual ratings later)
- `reviews_count`: 0 (to be updated)
- `opening_hours`: {} (empty object)

## After Migration

After successful migration, you can:

1. **Verify the data** in Supabase dashboard
2. **Update ratings and reviews** if you have that data
3. **Add opening hours** for each doctor
4. **Test your application** to ensure it's fetching data correctly

## Troubleshooting

### Error: "relation 'doctors' does not exist"
- Make sure you ran the SQL schema script in Supabase first

### Error: "Invalid API key"
- Check your `.env.local` file has the correct Supabase credentials

### Duplicate slug errors
- The script handles this automatically by appending numbers to duplicate slugs

### Rate limiting
- The script uses batches of 100 to avoid rate limits
- If you still hit limits, reduce the `batchSize` variable in the script

## Data Files

The script processes all JSON files in the `data/` folder:
- dataset_crawler-google-places_2026-02-05_13-53-03-881.json
- dataset_crawler-google-places_2026-02-05_13-53-03-881 (1).json
- dataset_crawler-google-places_2026-02-05_13-53-03-881 (2).json
- dataset_crawler-google-places_2026-02-05_13-53-03-881 (3).json
- dataset_crawler-google-places_2026-02-05_13-53-03-881 (4).json
- dataset_crawler-google-places_2026-02-05_13-53-03-881 (5).json

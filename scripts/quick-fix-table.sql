-- Quick fix for existing doctors table
-- Run this in Supabase SQL Editor

-- Add missing columns
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS city TEXT NOT NULL DEFAULT 'Indore';
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS state TEXT NOT NULL DEFAULT 'Madhya Pradesh';
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS postal_code TEXT;
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS website TEXT;

-- Make lat, lng, and address optional (allow defaults/nulls)
ALTER TABLE doctors ALTER COLUMN lat DROP NOT NULL;
ALTER TABLE doctors ALTER COLUMN lat SET DEFAULT 0;
ALTER TABLE doctors ALTER COLUMN lng DROP NOT NULL;
ALTER TABLE doctors ALTER COLUMN lng SET DEFAULT 0;
ALTER TABLE doctors ALTER COLUMN address DROP NOT NULL;
ALTER TABLE doctors ALTER COLUMN address SET DEFAULT '';

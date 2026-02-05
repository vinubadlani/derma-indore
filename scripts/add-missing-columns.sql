-- Add missing columns if they don't exist
DO $$ 
BEGIN
  -- Add tags column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'doctors' 
    AND column_name = 'tags'
  ) THEN
    ALTER TABLE doctors ADD COLUMN tags TEXT[] DEFAULT ARRAY[]::TEXT[];
  END IF;

  -- Add postal_code column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'doctors' 
    AND column_name = 'postal_code'
  ) THEN
    ALTER TABLE doctors ADD COLUMN postal_code TEXT;
  END IF;

  -- Add website column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'doctors' 
    AND column_name = 'website'
  ) THEN
    ALTER TABLE doctors ADD COLUMN website TEXT;
  END IF;

  -- Add city column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'doctors' 
    AND column_name = 'city'
  ) THEN
    ALTER TABLE doctors ADD COLUMN city TEXT NOT NULL DEFAULT 'Indore';
  END IF;

  -- Add state column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'doctors' 
    AND column_name = 'state'
  ) THEN
    ALTER TABLE doctors ADD COLUMN state TEXT NOT NULL DEFAULT 'Madhya Pradesh';
  END IF;
END $$;

-- Make lat and lng nullable and set defaults
ALTER TABLE doctors ALTER COLUMN lat DROP NOT NULL;
ALTER TABLE doctors ALTER COLUMN lat SET DEFAULT 0;
ALTER TABLE doctors ALTER COLUMN lng DROP NOT NULL;
ALTER TABLE doctors ALTER COLUMN lng SET DEFAULT 0;
ALTER TABLE doctors ALTER COLUMN address DROP NOT NULL;
ALTER TABLE doctors ALTER COLUMN address SET DEFAULT '';

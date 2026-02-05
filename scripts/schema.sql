-- Create doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  address TEXT DEFAULT '',
  locality TEXT NOT NULL,
  lat DOUBLE PRECISION DEFAULT 0,
  lng DOUBLE PRECISION DEFAULT 0,
  website TEXT,
  postal_code TEXT,
  city TEXT NOT NULL DEFAULT 'Indore',
  state TEXT NOT NULL DEFAULT 'Madhya Pradesh',
  opening_hours JSONB DEFAULT '{}'::jsonb,
  rating DOUBLE PRECISION DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_doctors_slug ON doctors(slug);

-- Create index on locality for filtering
CREATE INDEX IF NOT EXISTS idx_doctors_locality ON doctors(locality);

-- Create index on tags for treatment filtering
CREATE INDEX IF NOT EXISTS idx_doctors_tags ON doctors USING GIN(tags);

-- Create index on rating for sorting
CREATE INDEX IF NOT EXISTS idx_doctors_rating ON doctors(rating DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON doctors
  FOR SELECT USING (true);

-- Create policy to allow authenticated users to insert/update
CREATE POLICY "Allow authenticated insert/update" ON doctors
  FOR ALL USING (auth.role() = 'authenticated');

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
  patient_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on doctor_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_reviews_doctor_id ON reviews(doctor_id);

-- Enable RLS on reviews
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access to reviews
CREATE POLICY "Allow public read access" ON reviews
  FOR SELECT USING (true);

-- Create policy to allow authenticated users to insert reviews
CREATE POLICY "Allow authenticated insert" ON reviews
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

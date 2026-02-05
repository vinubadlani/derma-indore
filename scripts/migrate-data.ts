import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

// Load environment variables from .env.local
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('\n❌ Error: Missing Supabase credentials!');
  console.error('\nPlease create a .env.local file with:');
  console.error('NEXT_PUBLIC_SUPABASE_URL=your_supabase_url');
  console.error('NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key');
  console.error('\nYou can copy .env.local.example to get started.\n');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface GooglePlaceData {
  title: string;
  categories: string[];
  address: string;
  neighborhood?: string;
  street?: string;
  city: string;
  postalCode?: string;
  state: string;
  countryCode: string;
  website?: string | null;
  phone?: string;
  phoneUnformatted?: string;
  location: {
    lat: number;
    lng: number;
  };
  plusCode?: string;
  categoryName?: string;
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/dr\.?\s*/gi, 'dr-')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function extractDoctorName(title: string): string {
  // Remove common suffixes and clean up the title
  return title
    .replace(/\s*\|\s*Best.*$/i, '')
    .replace(/\s*-\s*Best.*$/i, '')
    .trim();
}

async function migrateData() {
  const dataDir = path.join(process.cwd(), 'data');
  const jsonFiles = fs.readdirSync(dataDir).filter(file => file.endsWith('.json'));

  console.log(`Found ${jsonFiles.length} JSON files to process`);

  const allDoctors: any[] = [];
  const doctorSlugs = new Set<string>();

  // Read and transform data from all JSON files
  for (const file of jsonFiles) {
    const filePath = path.join(dataDir, file);
    console.log(`Reading ${file}...`);
    
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const data: GooglePlaceData[] = JSON.parse(fileContent);
    
    console.log(`  Processing ${data.length} records...`);
    
    for (const place of data) {
      // Only skip if completely missing title
      if (!place.title || place.title.trim() === '') {
        continue;
      }

      const name = extractDoctorName(place.title);
      let slug = generateSlug(name);
      
      // Ensure unique slugs to prevent duplicates
      let counter = 1;
      const originalSlug = slug;
      while (doctorSlugs.has(slug)) {
        slug = `${originalSlug}-${counter}`;
        counter++;
      }
      doctorSlugs.add(slug);

      // Handle missing location data - use 0 as default
      const lat = place.location?.lat || 0;
      const lng = place.location?.lng || 0;

      const doctor = {
        slug,
        name,
        phone: place.phoneUnformatted || place.phone || '',
        address: place.address || '',
        locality: place.neighborhood || place.city || 'Indore',
        lat: lat,
        lng: lng,
        website: place.website || null,
        postal_code: place.postalCode || null,
        city: place.city || 'Indore',
        state: place.state || 'Madhya Pradesh',
        opening_hours: {},
        rating: 0,
        reviews_count: 0,
        tags: place.categories || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      allDoctors.push(doctor);
    }
  }

  console.log(`\nTotal doctors to migrate: ${allDoctors.length}`);
  console.log(`Unique doctors (after deduplication): ${allDoctors.length}`);

  // Insert data into Supabase in batches
  const batchSize = 100;
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < allDoctors.length; i += batchSize) {
    const batch = allDoctors.slice(i, i + batchSize);
    console.log(`\nInserting batch ${Math.floor(i / batchSize) + 1} (${batch.length} records)...`);

    const { data, error } = await supabase
      .from('doctors')
      .upsert(batch, { onConflict: 'slug' });

    if (error) {
      console.error(`Error inserting batch:`, error);
      errorCount += batch.length;
    } else {
      console.log(`✓ Successfully inserted batch`);
      successCount += batch.length;
    }
  }

  console.log(`\n=== Migration Summary ===`);
  console.log(`Total records processed: ${allDoctors.length}`);
  console.log(`Successfully inserted: ${successCount}`);
  console.log(`Errors: ${errorCount}`);
  
  // Show some sample data
  console.log(`\n=== Sample Data ===`);
  console.log(JSON.stringify(allDoctors.slice(0, 2), null, 2));
}

// Run migration
migrateData()
  .then(() => {
    console.log('\n✓ Migration completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n✗ Migration failed:', error);
    process.exit(1);
  });

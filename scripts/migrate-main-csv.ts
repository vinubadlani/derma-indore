import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { parse } from 'csv-parse/sync';

// Load environment variables from .env.local
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('\n❌ Error: Missing Supabase credentials!');
  console.error('\nPlease create a .env.local file with:');
  console.error('NEXT_PUBLIC_SUPABASE_URL=your_supabase_url');
  console.error('NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
    .replace(/\s*\(\s*.*?\s*\)\s*$/g, '')
    .trim();
}

function extractLocalityFromAddress(street: string, city: string): string {
  if (!street || street.trim() === '') {
    return city || 'Indore';
  }
  
  // Extract locality from street address
  const parts = street.split(',').map(p => p.trim());
  
  // Look for common locality patterns
  for (const part of parts) {
    if (part.match(/Nagar|Road|Colony|Bagh|Vihar|Pura|Ganj|Marg|Square|Circle/i)) {
      return part.replace(/^\d+[,\s]*/g, '').trim();
    }
  }
  
  // Return last meaningful part or city
  return parts[parts.length - 1] || city || 'Indore';
}

function normalizePhoneNumber(phone: string): string {
  if (!phone) return '';
  // Remove all non-digit characters except +
  return phone.replace(/[^\d+]/g, '');
}

async function clearExistingData() {
  console.log('\n🗑️  Clearing existing data...\n');
  
  try {
    const { error: doctorsError } = await supabase.from('doctors').delete().gte('id', '00000000-0000-0000-0000-000000000000');
    if (doctorsError && doctorsError.code !== 'PGRST116') {
      console.error('Error clearing doctors:', doctorsError);
    } else {
      console.log('✓ Cleared doctors');
    }

    console.log('\n✅ All existing data cleared!\n');
  } catch (error) {
    console.error('Error during cleanup:', error);
    throw error;
  }
}

async function migrateMainCSV() {
  console.log('\n🚀 Starting migration from main.csv...\n');

  const csvPath = path.join(process.cwd(), 'data', 'main.csv');
  
  if (!fs.existsSync(csvPath)) {
    console.error('❌ Error: main.csv not found in data folder!');
    process.exit(1);
  }

  // Read file and remove BOM if present
  let fileContent = fs.readFileSync(csvPath, 'utf-8');
  if (fileContent.charCodeAt(0) === 0xFEFF) {
    fileContent = fileContent.slice(1);
  }
  
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    relax_quotes: true,
    relax_column_count: true,
  });

  console.log(`📊 Found ${records.length} records in CSV\n`);

  // Clear existing data first
  await clearExistingData();

  const allDoctors: any[] = [];
  const doctorSlugs = new Set<string>();
  const localitiesMap = new Map<string, string>();
  const treatmentsMap = new Map<string, Set<string>>();

  // Process records
  for (const record of records) {
    if (!record.title || record.title.trim() === '') {
      continue;
    }

    const name = extractDoctorName(record.title);
    let slug = generateSlug(name);
    
    // Ensure unique slugs
    let counter = 1;
    const originalSlug = slug;
    while (doctorSlugs.has(slug)) {
      slug = `${originalSlug}-${counter}`;
      counter++;
    }
    doctorSlugs.add(slug);

    // Extract locality
    const locality = extractLocalityFromAddress(record.street || '', record.city || 'Indore');
    const localitySlug = generateSlug(locality);
    localitiesMap.set(localitySlug, locality);

    // Extract treatments from categories
    const treatments: string[] = [];
    for (let i = 0; i < 10; i++) {
      const category = record[`categories/${i}`];
      if (category && category.trim() !== '') {
        treatments.push(category.trim());
      }
    }

    // Store treatments for this doctor
    treatments.forEach(treatment => {
      if (!treatmentsMap.has(treatment)) {
        treatmentsMap.set(treatment, new Set());
      }
      treatmentsMap.get(treatment)!.add(slug);
    });

    // Build full address
    const addressParts = [record.street, record.city, record.state]
      .filter(p => p && p.trim() !== '');
    const fullAddress = addressParts.join(', ');

    const doctor = {
      name,
      slug,
      locality,
      rating: parseFloat(record.totalScore) || 0,
      reviews_count: parseInt(record.reviewsCount) || 0,
      phone: normalizePhoneNumber(record.phone),
      address: fullAddress,
      city: record.city || 'Indore',
      state: record.state || 'Madhya Pradesh',
      website: record.website && record.website.trim() !== '' ? record.website : null,
      tags: treatments,
    };

    allDoctors.push(doctor);
  }

  console.log(`\n✅ Processed ${allDoctors.length} doctors`);
  console.log(`📍 Found ${localitiesMap.size} unique localities`);
  console.log(`💉 Found ${treatmentsMap.size} unique treatments\n`);

  // Insert doctors
  console.log('👨‍⚕️ Inserting doctors...');
  
  const { data: doctorsData, error: doctorsError } = await supabase
    .from('doctors')
    .insert(allDoctors)
    .select();

  if (doctorsError) {
    console.error('❌ Error inserting doctors:', doctorsError);
    throw doctorsError;
  }
  console.log(`✓ Inserted ${doctorsData?.length || 0} doctors\n`);

  console.log('\n✅ Migration completed successfully!\n');
  console.log('📊 Summary:');
  console.log(`   • ${allDoctors.length} doctors`);
  console.log(`   • ${localitiesMap.size} unique localities`);
  console.log(`   • ${treatmentsMap.size} unique treatments\n`);
}

// Run migration
migrateMainCSV()
  .then(() => {
    console.log('🎉 Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  });

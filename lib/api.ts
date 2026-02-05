import { supabase } from './supabase';
import { Doctor, Locality, Treatment } from '@/types';

export async function getAllDoctors(): Promise<Doctor[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('*')
    .order('rating', { ascending: false });
  
  if (error) {
    console.error('Error fetching doctors:', error);
    return [];
  }
  
  return data?.map(doc => ({
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    phone: doc.phone,
    address: doc.address,
    locality: doc.locality,
    lat: doc.lat || 0,
    lng: doc.lng || 0,
    opening_hours: doc.opening_hours || {},
    rating: doc.rating || 0,
    reviews_count: doc.reviews_count || 0,
    tags: doc.tags || [],
    reviews: [],
  })) || [];
}

export async function getDoctorBySlug(slug: string): Promise<Doctor | null> {
  const { data, error } = await supabase
    .from('doctors')
    .select('*')
    .eq('slug', slug)
    .single();
  
  if (error) {
    console.error('Error fetching doctor:', error);
    return null;
  }
  
  if (!data) {
    return null;
  }
  
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    phone: data.phone,
    address: data.address,
    locality: data.locality,
    lat: data.lat || 0,
    lng: data.lng || 0,
    opening_hours: data.opening_hours || {},
    rating: data.rating || 0,
    reviews_count: data.reviews_count || 0,
    tags: data.tags || [],
    reviews: [],
  };
}

export async function getDoctorsByLocality(locality: string): Promise<Doctor[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('*')
    .ilike('locality', `%${locality}%`)
    .order('rating', { ascending: false });
  
  if (error) {
    console.error('Error fetching doctors by locality:', error);
    return [];
  }
  
  return data?.map(doc => ({
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    phone: doc.phone,
    address: doc.address,
    locality: doc.locality,
    lat: doc.lat || 0,
    lng: doc.lng || 0,
    opening_hours: doc.opening_hours || {},
    rating: doc.rating || 0,
    reviews_count: doc.reviews_count || 0,
    tags: doc.tags || [],
    reviews: [],
  })) || [];
}

export async function getDoctorsByTreatment(treatment: string): Promise<Doctor[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('*')
    .contains('tags', [treatment])
    .order('rating', { ascending: false });
  
  if (error) {
    console.error('Error fetching doctors by treatment:', error);
    return [];
  }
  
  return data?.map(doc => ({
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    phone: doc.phone,
    address: doc.address,
    locality: doc.locality,
    lat: doc.lat || 0,
    lng: doc.lng || 0,
    opening_hours: doc.opening_hours || {},
    rating: doc.rating || 0,
    reviews_count: doc.reviews_count || 0,
    tags: doc.tags || [],
    reviews: [],
  })) || [];
}

export async function getAllLocalities(): Promise<Locality[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('locality')
    .not('locality', 'is', null);
  
  if (error) {
    console.error('Error fetching localities:', error);
    return [];
  }
  
  // Group by locality and count
  const localityMap = new Map<string, number>();
  data?.forEach(doc => {
    const locality = doc.locality.trim();
    localityMap.set(locality, (localityMap.get(locality) || 0) + 1);
  });
  
  return Array.from(localityMap.entries())
    .map(([name, count]) => ({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      doctor_count: count,
    }))
    .sort((a, b) => b.doctor_count - a.doctor_count)
    .slice(0, 20);
}

export async function getAllTreatments(): Promise<Treatment[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('tags')
    .not('tags', 'is', null);
  
  if (error) {
    console.error('Error fetching treatments:', error);
    return [];
  }
  
  // Flatten and count tags
  const tagMap = new Map<string, number>();
  data?.forEach(doc => {
    doc.tags?.forEach((tag: string) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });
  
  return Array.from(tagMap.entries())
    .map(([name, count]) => ({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      doctor_count: count,
    }))
    .filter(t => t.doctor_count > 5) // Only show treatments with more than 5 doctors
    .sort((a, b) => b.doctor_count - a.doctor_count)
    .slice(0, 15);
}

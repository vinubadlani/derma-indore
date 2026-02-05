import { MetadataRoute } from 'next';
import { getAllDoctors, getAllLocalities, getAllTreatments } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://yourdomain.com'; // Replace with your actual domain
  
  const [doctors, localities, treatments] = await Promise.all([
    getAllDoctors(),
    getAllLocalities(),
    getAllTreatments(),
  ]);

  const doctorUrls = doctors.map((doctor) => ({
    url: `${baseUrl}/${doctor.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const localityUrls = localities.map((locality) => ({
    url: `${baseUrl}/dermatologist-in-${locality.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const treatmentUrls = treatments.map((treatment) => ({
    url: `${baseUrl}/dermatologist-for-${treatment.slug}-in-indore`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...doctorUrls,
    ...localityUrls,
    ...treatmentUrls,
  ];
}

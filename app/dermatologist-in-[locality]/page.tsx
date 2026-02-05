import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDoctorsByLocality, getAllLocalities } from '@/lib/api';
import { slugToTitle } from '@/lib/utils';
import SEOContentSection from '@/components/SEOContentSection';
import DoctorCard from '@/components/DoctorCard';

interface PageProps {
  params: {
    locality: string;
  };
}

export async function generateStaticParams() {
  const localities = await getAllLocalities();
  return localities.map((locality) => ({
    locality: locality.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const localityName = slugToTitle(params.locality);
  const title = `Best Dermatologist in ${localityName} Indore | Skin Specialist ${localityName}`;
  const description = `Find the best dermatologists in ${localityName}, Indore. Compare ratings, read patient reviews, and book appointments with top skin specialists in ${localityName} area.`;

  return {
    title,
    description,
    keywords: `dermatologist ${localityName}, skin specialist ${localityName} indore, best dermatologist in ${localityName}`,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default async function LocalityPage({ params }: PageProps) {
  const localityName = slugToTitle(params.locality);
  const doctors = await getDoctorsByLocality(localityName);

  if (doctors.length === 0) {
    notFound();
  }

  const seoContent = `Discover the best dermatologists in ${localityName}, Indore. Our comprehensive directory features top-rated skin specialists in the ${localityName} area with verified patient reviews and ratings. Whether you need treatment for acne, hair fall, pigmentation, or other skin conditions, find experienced dermatologists near you in ${localityName}. Compare doctors, read authentic patient feedback, and book appointments with the best skin care professionals in ${localityName}.`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEOContentSection 
        title={`Best Dermatologist in ${localityName}, Indore`}
        content={seoContent}
      />

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {doctors.length} Dermatologists in {localityName}
        </h2>
        <p className="text-gray-600">Top-rated skin specialists and dermatology clinics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

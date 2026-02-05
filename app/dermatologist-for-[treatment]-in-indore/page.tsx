import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDoctorsByTreatment, getAllTreatments } from '@/lib/api';
import { slugToTitle } from '@/lib/utils';
import SEOContentSection from '@/components/SEOContentSection';
import DoctorCard from '@/components/DoctorCard';

interface PageProps {
  params: {
    treatment: string;
  };
}

export async function generateStaticParams() {
  const treatments = await getAllTreatments();
  return treatments.map((treatment) => ({
    treatment: treatment.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const treatmentName = slugToTitle(params.treatment);
  const title = `Dermatologist for ${treatmentName} in Indore | Best ${treatmentName} Treatment`;
  const description = `Find the best dermatologists for ${treatmentName} treatment in Indore. Expert skin specialists with proven results in ${treatmentName}. Read reviews and book appointments.`;

  return {
    title,
    description,
    keywords: `${treatmentName} treatment indore, dermatologist for ${treatmentName}, ${treatmentName} specialist indore, best ${treatmentName} doctor`,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default async function TreatmentPage({ params }: PageProps) {
  const treatmentName = slugToTitle(params.treatment);
  const doctors = await getDoctorsByTreatment(treatmentName);

  if (doctors.length === 0) {
    notFound();
  }

  const seoContent = `Looking for expert ${treatmentName} treatment in Indore? Find the best dermatologists specializing in ${treatmentName} with our comprehensive directory. Our listed skin specialists have extensive experience treating ${treatmentName} and have received positive patient reviews. Compare doctors based on their ratings, patient feedback, and expertise in ${treatmentName} treatment. Book appointments with top-rated dermatologists in Indore who can provide effective solutions for your ${treatmentName} concerns.`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEOContentSection 
        title={`Dermatologist for ${treatmentName} in Indore`}
        content={seoContent}
      />

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {doctors.length} Specialists for {treatmentName}
        </h2>
        <p className="text-gray-600">Expert dermatologists treating {treatmentName} in Indore</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

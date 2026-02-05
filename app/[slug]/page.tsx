import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDoctorBySlug } from '@/lib/api';
import DoctorProfile from '@/components/DoctorProfile';
import StickyCallButton from '@/components/StickyCallButton';

interface PageProps {
  params: {
    slug: string;
  };
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const doctor = await getDoctorBySlug(params.slug);
  
  if (!doctor) {
    return {
      title: 'Doctor Not Found',
    };
  }

  const title = `${doctor.name} - Dermatologist in ${doctor.locality} Indore | Reviews & Address`;
  const description = `${doctor.name} is a top-rated dermatologist in ${doctor.locality}, Indore with ${doctor.rating} stars and ${doctor.reviews_count} reviews. Specializes in ${doctor.tags.slice(0, 3).join(', ')}. Book appointment now.`;

  return {
    title,
    description,
    keywords: `${doctor.name}, dermatologist ${doctor.locality}, skin specialist ${doctor.locality} indore, ${doctor.tags.join(', ')}`,
    openGraph: {
      title,
      description,
      type: 'profile',
    },
  };
}

export default async function DoctorPage({ params }: PageProps) {
  const doctor = await getDoctorBySlug(params.slug);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <DoctorProfile doctor={doctor} />
      <StickyCallButton phone={doctor.phone} doctorName={doctor.name} />
    </div>
  );
}

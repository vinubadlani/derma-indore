import Link from 'next/link';
import { Stethoscope, ChevronRight } from 'lucide-react';
import { Treatment } from '@/types';

interface TreatmentLinksProps {
  treatments: Treatment[];
}

export default function TreatmentLinks({ treatments }: TreatmentLinksProps) {
  if (treatments.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {treatments.map((treatment) => (
        <Link
          key={treatment.slug}
          href={`/dermatologist-for-${treatment.slug}-in-indore`}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-blue-600 text-gray-700 hover:text-white rounded-full border border-gray-200 hover:border-blue-600 transition-all shadow-sm hover:shadow-md font-medium"
        >
          <span>{treatment.name}</span>
        </Link>
      ))}
    </div>
  );
}

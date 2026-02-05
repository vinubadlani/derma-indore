import Link from 'next/link';
import { MapPin, ChevronRight } from 'lucide-react';
import { Locality } from '@/types';

interface LocalityLinksProps {
  localities: Locality[];
}

export default function LocalityLinks({ localities }: LocalityLinksProps) {
  if (localities.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {localities.map((locality) => (
        <Link
          key={locality.slug}
          href={`/dermatologist-in-${locality.slug}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-blue-600 text-gray-700 hover:text-white rounded-full border border-gray-200 hover:border-blue-600 transition-all shadow-sm hover:shadow-md font-medium"
        >
          <span>{locality.name}</span>
        </Link>
      ))}
    </div>
  );
}

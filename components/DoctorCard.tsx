import Link from 'next/link';
import { Phone, MapPin, Navigation, Star, ExternalLink } from 'lucide-react';
import { Doctor } from '@/types';
import { getInitials } from '@/lib/utils';

interface DoctorCardProps {
  doctor: Doctor;
}

const gradients = [
  'gradient-avatar',
  'gradient-avatar-alt',
  'gradient-avatar-blue',
  'gradient-avatar-green',
  'gradient-avatar-orange',
];

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const gradientClass = gradients[Math.abs(doctor.name.charCodeAt(0) % gradients.length)];
  const topTags = doctor.tags.slice(0, 3);

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className={
              i < fullStars
                ? 'fill-yellow-400 text-yellow-400'
                : i === fullStars && hasHalfStar
                ? 'fill-yellow-400 text-yellow-400 opacity-50'
                : 'text-gray-300'
            }
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
      <div className="p-6">
        {/* Avatar and basic info */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-20 h-20 rounded-full ${gradientClass} flex items-center justify-center flex-shrink-0 shadow-lg`}>
            <span className="text-white text-2xl font-bold">{getInitials(doctor.name)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <Link href={`/${doctor.slug}`}>
              <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                {doctor.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              <MapPin size={14} className="flex-shrink-0" />
              <span className="line-clamp-1">{doctor.locality}, Indore</span>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-50 to-orange-50 px-3 py-1.5 rounded-lg">
              <span className="text-2xl font-bold text-gray-900">{doctor.rating}</span>
              {renderStars(doctor.rating)}
            </div>
            <span className="text-sm text-gray-500">({doctor.reviews_count} reviews)</span>
          </div>
        </div>

        {/* Treatment tags */}
        {topTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {topTags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg font-medium border border-blue-100"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-2 mb-4">
          <a
            href={`tel:${doctor.phone}`}
            className="text-blue-600 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition-colors"
            title="Call"
          >
            <Phone size={18} />
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(doctor.name + ' ' + doctor.locality + ' Indore')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition-colors"
            title="Directions"
          >
            <Navigation size={18} />
          </a>
          <span className="flex-1 text-center text-sm text-gray-500">Swipe | Reviews</span>
        </div>

        {/* Call Now button */}
        <a
          href={`tel:${doctor.phone}`}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3.5 px-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
        >
          <Phone size={18} />
          <span>Call Now</span>
        </a>
      </div>
    </div>
  );
}
